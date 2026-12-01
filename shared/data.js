/* Datos compartidos de Tecni Muebles — editá precios acá (null = "Consultar") */
window.TM = (() => {
  const WA = '595984030185', CUOTAS = 12;
  const FIN = {
    satinado: { n: 'Acero satinado', img: '../img/fin_satinado.jpg' },
    cromado:  { n: 'Cromado espejo', img: '../img/fin_cromado.jpg' },
    negro:    { n: 'Negro mate',     img: '../img/fin_negro.jpg' }
  };
  const P = [
    { id:'vertice', cat:'Mesas', name:'Mesa Vértice', short:'Vértice', sub:'Vidrio templado · base de acero en cruz', story:'Una base que se cruza para que el vidrio parezca flotar.', img:['vertice1','vertice3','vertice2','vertice4','vertice5'], sizes:[{n:'80×80',price:1890000},{n:'100×100',price:2290000},{n:'A medida'}], fins:['satinado','cromado','negro'], style:'moderno', space:'mediano' },
    { id:'prisma',  cat:'Mesas', name:'Mesa Prisma',  short:'Prisma',  sub:'Vidrio templado · base cromada en estrella', story:'Una escultura de acero que multiplica la luz de tu living.', img:['prisma1','prisma2','prisma3'], sizes:[{n:'90×90',price:2190000},{n:'110×110',price:2690000},{n:'A medida'}], fins:['cromado','satinado'], style:'lujo', space:'grande' },
    { id:'urbana',  cat:'Mesas', name:'Mesa Urbana',  short:'Urbana',  sub:'Vidrio templado · hierro negro mate', story:'Líneas limpias en hierro negro para un living luminoso.', img:['urbana1'], sizes:[{n:'120×60',price:1590000},{n:'A medida'}], fins:['negro','satinado'], style:'industrial', space:'chico' },
    { id:'nativa',  cat:'Sofás', name:'Sofá Nativa',  short:'Nativa',  sub:'Estructura de hierro · tapizado texturado', story:'Sereno por naturaleza. Firme por diseño.', img:['nativa1','nativa2'], sizes:[{n:'Estándar',price:2490000}], colors:[{n:'Verde bosque',c:'#4f6e5c'},{n:'Borgoña',c:'#7a1f2b'},{n:'Negro',c:'#1b1b1b'}], style:'moderno', space:'mediano' }
  ];
  const src = n => '../img/' + n + '.jpg';
  const gs = n => '₲ ' + Math.round(n).toLocaleString('es-PY').replace(/,/g, '.');
  const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
  const byId = id => P.find(p => p.id === id);
  const minP = p => { const v = p.sizes.map(s => s.price).filter(Boolean); return v.length ? Math.min(...v) : null; };
  const priceTxt = p => { const m = minP(p); return m ? (p.sizes.filter(s => s.price).length > 1 ? 'Desde ' : '') + gs(m) : 'Consultar'; };
  const ask = (p, opt) => `Hola Tecni Muebles, quiero pedir:\n• ${p.name}${opt ? ' — ' + opt : ''}\nPago: en cuotas. ¿Me confirman precio y plazo?`;
  return { WA, CUOTAS, FIN, P, src, gs, wa, byId, minP, priceTxt, ask };
})();
