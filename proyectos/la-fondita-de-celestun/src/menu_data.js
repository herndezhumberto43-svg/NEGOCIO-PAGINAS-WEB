const AJO30={label:'Al ajo',price:30}, AJO20={label:'Al ajo',price:20}, AJO25={label:'Al ajo',price:25}, GRAT={label:'Gratinado',price:20};
const MENU=[
 {cat:'Especialidades del Chef',ico:'👨‍🍳',items:[
  ['Camarones a la Crema de Coco','Acompañado con granos de elotes y arroz',265],
  ['Camarones Zarandeados','Camarones con cáscara bañados en salsa valentina',235],
  ['Brochetas Mar y Tierra','Camarón, jamón y arrachera',235],
  ['Camarones al Tamarindo','Camarones con cáscara bañados en salsa de tamarindo',225],
  ['Tacos a la Fondita','Tacos de camarón con pimientos y queso derretido',225],
  ['Camarones Champiloli','Preparado con champiñones y cebolla',220],
  ['Brochetas de Camarón','Acompañado de salsa chipotle y salsa habanera de la casa',215],
  ['Tacos al Gobernador','Acompañado de salsa chipotle y salsa habanera de la casa',205],
  ['Omelette de Camarón','Torta de huevo con camarón',160],
  ['Molcajete Mar y Tierra','Tentáculos de pulpo, camarones grandes, carne de arrachera y jamón, acompañado de una salsa casera',315],
  ['Camarones Waka-Waka','Camarones grandes enrollados en tocino, acompañado de jamón y guacamole',295],
  ['Camarones al Coco','Camarones grandes empanizados con coco rayado, acompañado con salsa de mango',285],
  ['Camarones By Yoni','Camarones grandes capeados acompañado con salsa de la casa',265],
  ['Especial de La Fondita','Incluye haranchac, manitas de cangrejo, ceviche mixto, pulpo frito, camarón al mojo de ajo, arroz y ensalada',685],
  ['Aguachile Mixta','',null]
 ]},
 {cat:'Tinkixic sobre encargo',ico:'🐟',note:'Sobre encargo',items:[
  ['Tinkixic Del Chef','A partir de 3 kg',null],
  ['Tinkixic Con Mariscos','A partir de 3 kg',null]
 ]},
 {cat:'Paella',ico:'🥘',items:[
  ['Molcajete Perrón','',null]
 ]},
 {cat:'Sopas y Caldos',ico:'🍲',items:[
  ['Sopa de Marisco con Queso','Caldo de pescado con camarón, caracol, jaiba y pulpo',210],
  ['Sopa de Marisco','Caldo de pescado con camarón, caracol, jaiba y pulpo',200],
  ['Sopa de Solo Camarón','Receta de la casa',200],
  ['Caldo Vip','Caldo de pescado con camarones grandes con cáscara, jaiba con cáscara y carne de pescado',215],
  ['Caldo Tlalpeño','Caldo de pescado con verduras, arroz, queso y chipotle',165],
  ['Caldo de Pescado','Con dos piezas de pescado',135],
  ['Caldo Sencillo','No incluye carne',105]
 ]},
 {cat:'Chilpacholes',ico:'🦀',items:[
  ['Chilpachole de Camarón o Jaiba','Estofado de camarones grandes o jaiba con cáscara',200],
  ['Chilpachole de Camarón y Jaiba','Estofado de camarones grandes y jaiba con cáscara',210],
  ['Chilpanissin (Camarón o Jaiba)','Chilpachole de camarón sin cáscara o de pulpa de jaiba',200],
  ['Chilpanissin de Camarón y Jaiba','Chilpachole de camarón sin cáscara y de pulpa de jaiba',210],
  ['Chilpanissin de Pulpo','',220]
 ]},
 {cat:'Pescados',ico:'🎣',items:[
  ['Postas por Kilo','Al ajo + $30 extra',275,AJO30],
  ['Pescado Frito por Kilo','Al ajo + $30 extra',275,AJO30],
  ['Postas por Orden','Al ajo + $20 extra',205,AJO20],
  ['Pescado Frito por Orden','Al ajo + $20 extra',200,AJO20],
  ['Pescado Frito por Orden Grande','Al ajo + $25 extra',230,AJO25],
  ['Pescado Asado','',245],
  ['Pescado Empapelado','',235]
 ]},
 {cat:'Entradas',ico:'🥑',items:[
  ['Guacamole','',110],
  ['Queso Fundido','',140],
  ['Papas a la Francesa','',110],
  ['Orden de Frijol','',75],
  ['Plátanos Fritos','Lechera o media crema',90]
 ]},
 {cat:'Ceviches',ico:'🍋',items:[
  ['Mariscos con Pulpo','Puede ser solo pulpo',275],
  ['Haranchac con Pulpo','Ceviche al mojo de ajo',280],
  ['Haranchac','Ceviche al mojo de ajo de camarón y caracol',230,null,'Recomendado en opiniones'],
  ['Haranchac de un Marisco','Ceviche al mojo de ajo de camarón o caracol',270],
  ['Ceviche Mixto','Camarón, caracol y pescado',230],
  ['Ceviche de Dos Mariscos','A elegir sin pulpo y sin jaiba',230],
  ['Ceviche de un Marisco','A elegir sin pulpo y sin jaiba',230],
  ['Ensalada de Camarón','Corte de verdura estilo juliana',275],
  ['Ensalada Mixta','Camarón, caracol, pescado y jaiba',235],
  ['Ensalada de Pulpo','Corte de verdura estilo juliana',285]
 ]},
 {cat:'Cócteles',ico:'🍤',items:[
  ['Vuelve a la Vida','Camarón, caracol, jaiba, ostión y pulpo',215],
  ['Cóctel de Pulpo','',215],
  ['Cóctel de Camarón','',150],
  ['Cóctel de Caracol','',150],
  ['Cóctel de Ostión','',150],
  ['Cóctel de Jaiba','',235]
 ]},
 {cat:'Pastas',ico:'🍝',items:[
  ['Espagueti Marinero','Pasta blanca acompañada de camarón, caracol, pulpo y queso parmesano',255],
  ['Espagueti con Camarón','Pasta roja acompañada de camarones grandes y queso parmesano',215],
  ['Espagueti con Pechuga de Pollo','Pasta roja con tiras de pollo empanizadas o a la plancha',195],
  ['Espagueti sin Camarón','Pasta roja acompañada de queso parmesano',175]
 ]},
 {cat:'Kids Menu',ico:'🧒',items:[
  ['Arrachera','Acompañada de cebolla caramelizada y guacamole',225],
  ['Pechuga de Pollo','A la plancha o empanizada',155],
  ['Hamburguesa de Res','Acompañada con papas a la francesa',145],
  ['Hamburguesa de Pollo','Acompañada con papas a la francesa',null]
 ]},
 {cat:'Por Temporada',ico:'🦞',note:'Disponibilidad según temporada',items:[
  ['Hueva de Pescado','',335],
  ['Callo de Hacha','Con limón, sal y chile chiltepín',725],
  ['Carpacho de Robalo','',335],
  ['Manitas de Cangrejo Especiales','Preparadas al ajo o a la mantequilla',325],
  ['Manitas de Cangrejo Naturales','Preparadas con limón y sal',315],
  ['Lisa Asada','',null],
  ['Langosta a la Fondita','Preparada a la mantequilla y queso gratinado',null],
  ['Langosta a la Diabla','Preparada con tomate, cebolla y chile chipotle',null],
  ['Langosta al Ajo o a la Mantequilla','',null],
  ['Ostión en Concha','',250],
  ['Pescado Sarandeado','',null]
 ]},
 {cat:'Platos Fuertes de Filete',ico:'🍽️',items:[
  ['Filete Relleno de un Marisco','A elegir, sin pulpo y sin jaiba. Gratinado + $20 extra',245,GRAT],
  ['Filete Relleno de Mariscos','Camarón, caracol, pulpo y jaiba. Gratinado + $20 extra',225,GRAT],
  ['Tibón Marino','Corte especial de pescado, a la plancha, al ajo o a la mantequilla',205],
  ['Pan de Cazón','Tortilla con carne de cazón, acompañado de frijol, salsa de tomate y chile habanero',185],
  ['Orden de Cazón','Sofrito de carne de cazón deshebrado',185],
  ['Filete a la Plancha','Incluye guarnición',185],
  ['Filete a la Mantequilla','Incluye guarnición',185],
  ['Filete al Mojo de Ajo','Sofrito con cebolla y ajo',185],
  ['Filete Empanizado','Incluye guarnición',185],
  ['Filete a la Diabla','Sofrito en chipotle y verduras en juliana, acompañado en arroz',185],
  ['Filete al Huajillo','Preparados con almendras, ajo y acompañado de arroz',185],
  ['Filete Relleno de Mariscos a la Plancha','Camarón, caracol, pulpo y jaiba',225]
 ]},
 {cat:'Complementos Extras',ico:'🧄',items:[
  ['Orden de Ensalada','',40],['Nipec','',35],['Orden de Ajo','Receta de la casa',40],['Orden de Arroz','',40],
  ['Jugo de Ostión Especial','Preparado con un toque del chef',40],['Jugo de Ostión','Solo jugo',25],
  ['Cebolla Curtida','',18],['Tortilla de Harina','',40],['Extra de Tamarindo','',40],
  ['Extra de Salsa Hanna','',40],['Extra de Salsa Diabla','',40],['Orden de Aguacate','',68]
 ]},
 {cat:'Postres',ico:'🍮',items:[
  ['Flan','',50],['Crema de Coco','',50],['Crema Española','',50],['Paleta de Agua y Crema','',35],['Paleta de Alcohol','',40]
 ]}
];
MENU.forEach((c,ci)=>{c.id='cat'+ci;c.items=c.items.map((a,ii)=>({id:ci+'-'+ii,name:a[0],desc:a[1],price:a[2],opt:a[3]||null,tag:a[4]||null}))});
