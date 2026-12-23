/* Mapa de calles con colores claros tipo navegador.
   Datos: OpenStreetMap, servidos por OpenFreeMap (sin clave). Si no carga, usa el mapa de Esri. */
(() => {
  const LIBRERIAS = [
    ['https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl.js', 'sha384-X6kbdejl82fAIaiA17OIV7LfhWyT6rQvwuUjE6h1+vcrMM+DMjVkzy6lgHDrNksF'],
    ['https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js', 'sha384-tXYNKOHx4T02jMP7YYCtBxPIv1B5gaA5mcVPBzqMp6d7VzWzxJgI2aWF/nJLrQdS'],
  ];
  const ESTILO = 'https://tiles.openfreemap.org/styles/liberty';
  const ATRIBUCION = '<a href="https://openfreemap.org">OpenFreeMap</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

  const cargarScript = ([src, integrity]) => new Promise((ok, mal) => {
    const s = document.createElement('script');
    Object.assign(s, { src, integrity, crossOrigin: 'anonymous', onload: ok, onerror: () => mal(new Error('No cargó ' + src)) });
    document.head.appendChild(s);
  });

  // Color de cada capa del estilo; la primera regla que coincide manda
  const COLORES = [
    [/^background$/, '#eceef1'], [/^landuse_residential$/, '#e6e8ec'],
    [/^park$|^landcover_(wood|grass)$/, '#cdebd3'], [/^park_outline$/, '#cdebd3'],
    [/^landuse_(pitch|track|cemetery)$/, '#c3e6cb'], [/^landuse_school$/, '#eff0f3'], [/^landuse_hospital$/, '#fbe6e6'],
    [/^landcover_sand$/, '#f6efda'], [/^water$|^waterway_(tunnel|river|other)$/, '#a5d5fa'],
    [/^aeroway_fill$/, '#e4e7ec'], [/^aeroway_/, '#cfd5de'], [/^building$/, '#dadde2'],
    [/_motorway(_link)?_casing$/, '#e8ac3a'], [/_motorway(_link)?$/, '#fbd368'],
    [/_(trunk_primary|link)_casing$/, '#ecc673'], [/_(trunk_primary|link)$/, '#fde7a5'],
    [/_secondary_tertiary_casing$/, '#bcc4ce'], [/_secondary_tertiary$/, '#ffffff'],
    [/_(minor|street|service_track|path_pedestrian)_casing$/, '#cdd3da'], [/_(minor|street|service_track|path_pedestrian)$/, '#ffffff'],
  ];
  function pintarEstilo(e) {
    e.layers = e.layers.filter(c => !['natural_earth', 'building-3d', 'road_area_pattern', 'landcover_wetland'].includes(c.id));
    delete e.sources.ne2_shaded;
    for (const c of e.layers) {
      c.paint ||= {};
      if (c.id === 'building') { delete c.maxzoom; delete c.paint['fill-outline-color']; }
      const regla = COLORES.find(([r]) => r.test(c.id));
      if (regla && c.type !== 'symbol') {
        c.paint[c.type + '-color'] = regla[1];
        if (/^(park|landuse_|landcover_)/.test(c.id)) c.paint[c.type + '-opacity'] = 1;
      }
      const campo = c.layout?.['text-field'];
      if (c.type === 'symbol' && campo && !/shield/.test(c.id)) {
        c.layout['text-field'] = ['coalesce', ['get', 'name:es'], ['get', 'name']];
        c.paint['text-color'] = /water/.test(c.id) ? '#3f7fb5' : /^label_/.test(c.id) ? '#202124' : /^poi/.test(c.id) ? '#5b6b7d' : '#4d5156';
        if (c.id === 'label_other') { delete c.layout['text-transform']; delete c.layout['text-letter-spacing']; c.paint['text-color'] = '#4d5156'; }
        if (/^(label_(other|village|town)|poi_.*)$/.test(c.id)) c.layout['text-font'] = ['Noto Sans Regular'];
        c.paint['text-halo-color'] = '#ffffff';
        c.paint['text-halo-width'] = 1.4;
      }
    }
    return e;
  }

  // El complemento reacomoda el mapa un instante después de cambiar de tamaño o acercarse. Si en ese
  // instante el mapa ya se quitó, falla: aquí se hace lo mismo, pero solo si el mapa sigue puesto.
  function protegerRetiro() {
    L.MaplibreGL.prototype._transitionEnd = function () {
      L.Util.requestAnimFrame(() => {
        const mapa = this._map, gl = this._glMap;
        if (!mapa || !gl) return;
        const zoom = mapa.getZoom(), center = mapa.getCenter();
        const offset = mapa.latLngToContainerPoint(mapa.getBounds().getNorthWest());
        this._resizeContainer();
        L.DomUtil.setTransform(gl._actualCanvas, offset, 1);
        gl.once('moveend', () => { if (this._map && this._glMap) this._zoomEnd(); });
        gl.jumpTo({ center, zoom: zoom - 1 });
      });
    };
  }

  let preparado = null;   // una sola descarga para todos los mapas de la página
  const preparar = () => preparado ||= (async () => {
    if (!document.createElement('canvas').getContext('webgl2')) throw new Error('sin WebGL');
    const [r] = await Promise.all([
      fetch(ESTILO, { signal: AbortSignal.timeout(12000) }),
      cargarScript(LIBRERIAS[0]).then(() => cargarScript(LIBRERIAS[1])).then(protegerRetiro),
    ]);
    if (!r.ok) throw new Error('estilo ' + r.status);
    return pintarEstilo(await r.json());
  })().catch(e => { preparado = null; throw e; });

  // Capa de calles para un mapa de Leaflet
  window.capaCalles = () => {
    const grupo = L.layerGroup();
    let puesta = false;
    const respaldo = () => {
      grupo.clearLayers();
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 19, attribution: 'Esri, HERE, Garmin, OpenStreetMap',
      }).addTo(grupo);
    };
    grupo.on('add', async () => {
      if (puesta) return;
      puesta = true;
      try {
        const estilo = await preparar();
        const gl = L.maplibreGL({ style: structuredClone(estilo), attributionControl: { customAttribution: ATRIBUCION } });
        gl.on('add', () => {
          const m = gl.getMaplibreMap();
          let lista = false;
          m.once('load', () => { lista = true; });
          m.on('error', (e) => { if (!lista && /openmaptiles/.test(e.sourceId || '')) { lista = true; setTimeout(respaldo); } });
        });
        gl.addTo(grupo);
      } catch (e) { console.warn('Mapa de respaldo:', e.message); respaldo(); }
    });
    return grupo;
  };
})();
