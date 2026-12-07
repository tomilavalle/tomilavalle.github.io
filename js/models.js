// Modelos 3D (carrusel + ventana de detalle). Las fotos grandes se cargan desde Behance;
// si no cargan, se usa la copia local.
window.MODELS = (() => {
  const B = "https://mir-s3-cdn-cf.behance.net/";
  const L = "assets/img/3d/";
  const pm = p => B + "project_modules/" + p;
  return [
    {
      slug: "gold-coin", title: "Gold Coin", tools: "BLENDER · CHATGPT",
      cover: B + "projects/max_808_webp/627a33239355151.Y3JvcCwxMzUwLDEwNTUsMCwxMw.png",
      es: "Moneda 3D basada en un diseño generado con IA. Convertí la imagen inicial a SVG para trabajarla en Blender sin rehacer la topología, extruí la forma, apliqué materiales y armé la iluminación para el render final. Un flujo rápido que combina herramientas modernas con técnicas tradicionales de modelado 3D.",
      en: "3D coin model based on a design generated with AI. I converted the initial image to SVG to work with it in Blender without rebuilding the topology, extruded the shape, applied materials, and set up the lighting to achieve the final render. A fast and efficient workflow that combines modern tools with traditional 3D modeling techniques.",
      imgs: [[pm("fs_webp/75f3ad239355151.69274e9e7fc76.png")], [pm("max_1200_webp/a1d71b239355151.69274e9e8018e.png")]],
      vids: ["6dGa5EAxRNt"], link: "https://www.behance.net/gallery/239355151/Gold-coin"
    },
    {
      slug: "survival-knife", title: "Survival Knife", tools: "BLENDER · EEVEE",
      cover: B + "projects/max_808_webp/1b2568238926177.Y3JvcCw5ODEsNzY4LDE3OSww.png",
      es: "Cuchillo de supervivencia modelado en Blender, con topología limpia y optimizada para tiempo real. Busqué formas sólidas, detalles precisos y un acabado realista, a la altura de un asset de juego de calidad. Es parte de mi práctica constante en modelado 3D orientado a producción.",
      en: "A survival knife modeled in Blender, featuring clean and optimized topology for use in real-time environments. I focused on achieving solid shapes, precise details, and a realistic finish suitable for a high-quality game asset. This piece is part of my ongoing practice and improvement in production-oriented 3D modeling.",
      imgs: [[pm("max_1200_webp/c6a972238926177.691e610029fbd.png")], [pm("max_1200_webp/b7518f238926177.691e610106ed5.png")], [pm("fs_webp/b40116238926177.691e61030bd84.png")]],
      vids: ["5kgF-jqbfyE", "IgX_Jy7TaLb", "5GU5dXWcxJJ"], link: "https://www.behance.net/gallery/238926177/Survival-Knife"
    },
    {
      slug: "bayonet-knife", title: "Bayonet Knife", tools: "BLENDER · CHATGPT",
      cover: B + "projects/max_808_webp/be7425238906745.Y3JvcCw5ODEsNzY4LDE3OSww.jpg",
      es: "Cuchillo bayoneta modelado en Blender, con topología limpia y uniforme, optimizado para motores en tiempo real. Pensado para integrarse en Counter-Strike, equilibrando detalle, rendimiento y un flujo de trabajo profesional.",
      en: "3D model of a bayonet knife created in Blender, featuring clean and uniform topology, optimized for real-time engines. Designed with Counter-Strike integration in mind, balancing detail, performance, and a professional workflow.",
      imgs: [[pm("fs_webp/18c15a238906745.691dfccb5acf9.png")], [pm("fs_webp/31765e238906745.691dfccb5b53a.png")], [pm("fs_webp/c6c1d9238906745.691e02810cc59.png")], [pm("fs_webp/a2d20d238906745.691e05d859572.png")]],
      vids: ["4yEpVZFVHVt"], link: "https://www.behance.net/gallery/238906745/Bayonet-Knife"
    },
    {
      slug: "lockers", title: "Lockers", tools: "BLENDER",
      cover: B + "projects/max_808_webp/23ca5e238004075.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png",
      es: "Lockers escolares low poly con texturas de alta calidad. Mezcla geometría simple con materiales detallados para lograr un look estilizado y equilibrado. Tiene algunas referencias personales y easter eggs sobre mí y un amigo, que lo hacen más único.",
      en: "Low poly 3D model of school lockers with high-quality textures. The design mixes simple geometry with detailed materials to achieve a balanced, stylized look. There are also a few hidden personal references and Easter eggs related to me and a friend, making the piece a bit more unique and fun.",
      imgs: [[pm("fs_webp/0ee177238004075.690be646befc4.png")], [pm("fs_webp/3ecd4f238004075.690be646bfb93.png")], [pm("fs_webp/bff494238004075.690be646bf43f.png")]],
      vids: [], link: "https://www.behance.net/gallery/238004075/Lockers"
    },
    {
      slug: "skatepark", title: "Skatepark", tools: "BLENDER · EEVEE",
      cover: B + "projects/max_808_webp/f75c83237401969.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png",
      es: "Skatepark low poly modelado en Blender y renderizado con Eevee.",
      en: "Low poly skatepark modeled in Blender and rendered with Eevee.",
      imgs: [[pm("fs_webp/ecb650237401969.69001341833db.png")], [pm("fs_webp/d8e78e237401969.690013418399b.png")], [pm("fs_webp/f17a18237401969.69001341845d5.png")], [pm("fs_webp/6be67f237401969.69001341840fc.png")], [pm("fs_webp/a15466237401969.6900134184c9c.png")]],
      vids: [], link: "https://www.behance.net/gallery/237401969/Skatepark"
    },
    {
      slug: "airpods", title: "AirPods 2nd Gen", tools: "BLENDER",
      cover: B + "projects/max_808_webp/19f421236655751.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png",
      es: "Modelado 3D de los AirPods de segunda generación en Blender, con renders de producto y wireframe.",
      en: "3D model of the second-generation AirPods in Blender, with product renders and wireframe.",
      imgs: [[pm("fs_webp/c53b28236655751.68f05e07e5fb0.png")], [pm("fs_webp/ece599236655751.68f05e07e67cf.png")], [pm("max_1200_webp/1d3657236655751.68f05eb85a468.png")], [pm("max_1200_webp/eb4805236655751.68f05e05826e3.png")], [pm("max_1200_webp/284b0d236655751.68f05e065d540.png")]],
      vids: ["8NU7RRLCTX-", "VtZehLzsTiw"], link: "https://www.behance.net/gallery/236655751/Air-Pods-2st-generation"
    },
    {
      slug: "car-pack", title: "Low Poly Car Pack", tools: "BLENDER · EEVEE",
      cover: B + "projects/max_808_webp/62e9b0236140111.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png",
      es: "Pack de autos low poly modelados en Blender y renderizados con Eevee: autos, camionetas y ambulancias.",
      en: "Low poly car pack modeled in Blender and rendered with Eevee: cars, vans and ambulances.",
      imgs: [[pm("fs_webp/865198236140111.68e5b45b43251.png")], [pm("fs_webp/149de7236140111.68e5b45b425db.png")], [pm("fs_webp/74edb3236140111.68e5b45b42d42.png")], [pm("fs_webp/de2495236140111.68e5b45b44300.png")], [pm("fs_webp/f4b39e236140111.68e5b45b43731.png")]],
      vids: [], link: "https://www.behance.net/gallery/236140111/Low-Poly-Car-Pack"
    },
    {
      slug: "wooden-objects", title: "Low Poly Wooden Objects", tools: "BLENDER",
      cover: B + "projects/max_808_webp/77dfca232884253.Y3JvcCw4NTksNjcyLDMzOCww.png",
      es: "Set de objetos de madera low poly modelados en Blender: mesas, bancos, sillas, barriles, cajas, una carreta y una escalera.",
      en: "Set of low poly wooden objects modeled in Blender: tables, benches, chairs, barrels, crates, a cart and a ladder.",
      imgs: [[pm("fs_webp/4cc44a232884253.68a64bee6f4d1.png")], [pm("fs_webp/e3c715232884253.68a64bee70eeb.png")], [pm("fs_webp/8f233b232884253.68a64bee7038c.png")], [pm("fs_webp/35cbd0232884253.68a64bee7146f.png")], [pm("fs_webp/ae08f8232884253.68a64bee6fc87.png")]],
      vids: ["PkQWeVPzBrP", "E37KeI5ZkSf"], link: "https://www.behance.net/gallery/232884253/Low-Poly-Wooden-Objects"
    },
    {
      slug: "fences", title: "Wooden Fences", tools: "BLENDER",
      cover: "assets/img/vallas.jpg",
      es: "Set de vallas modulares que se repiten y combinan entre sí, para armar cercos de distinto largo sin que se note el empalme.",
      en: "A set of modular fences that repeat and combine with each other, to build fences of any length without visible seams.",
      imgs: [["assets/img/vallas.jpg"]], vids: [], link: ""
    }
  ].map(m => {
    // copia local de cada foto, para cuando Behance no carga
    m.coverFb = m.cover.startsWith("http") ? L + m.slug + "-cover.jpg" : m.cover;
    m.imgs = m.imgs.map((x, i) => [x[0], x[0].startsWith("http") ? L + m.slug + "-" + (i + 1) + ".jpg" : x[0]]);
    return m;
  });
})();
