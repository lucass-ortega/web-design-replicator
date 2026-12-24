# Migración de imágenes para Vercel

Se recuperaron las 37 imágenes del proyecto en `public/images/` (16.191.936 bytes). Ninguna imagen quedó sin recuperar.

Se conservaron los bytes originales, los formatos PNG/JPEG, las dimensiones y el contenido. No se convirtió a WebP porque eso alteraría los originales. No se modificaron textos, estilos, encuadres, controles, composición ni enlaces externos.

Todas las referencias activas ahora usan `/images/…`, sin `public/` en la dirección del navegador. No quedan imports `.asset.json` ni rutas `/__l5e/assets-v1/` en `src/` ni `public/`.

Los 37 punteros antiguos se conservan únicamente en `.lovable/asset-archive/`, fuera del código de la aplicación. Allí siguen apareciendo las rutas históricas. No se borraron los recursos remotos, para no romper versiones anteriores. Los originales que ya no se muestran en el sitio también se recuperaron, sin volver a incorporarlos a las páginas.

El favicon existente en `public/favicon.png` sigue intacto y fue comprobado.

## Verificaciones realizadas

- Las 37 nuevas direcciones devolvieron HTTP 200 y contenido de imagen en el servidor de prueba.
- Sus tamaños y huellas SHA-256 coinciden con los archivos originales recuperados.
- Las seis páginas se revisaron a 1280 × 1800 y 390 × 844: todas las imágenes se decodificaron, sin desborde horizontal ni errores de página.
- Se seleccionaron todas las fotos de los tres carruseles de aventuras y las dos fotos de Inicio.
- No hubo solicitudes de imágenes a rutas internas de Lovable.
- Las 13 pruebas del proyecto pasaron y la comprobación de compilación indicó build OK.
- El mapa externo de Google Maps no forma parte de esta migración y no se verificó su funcionamiento.

## Validación pendiente en Vercel

No se tuvo acceso al despliegue de Vercel ni se realizó un despliegue allí. Es necesario volver a desplegar la versión actualizada y comprobar las páginas y una dirección `/images/…` en su dominio de producción. Esta migración corrige la dependencia de imágenes; no cambia la configuración de alojamiento del proyecto.

## Lista completa de imágenes migradas

| Ruta pública | Dimensiones originales | Bytes |
| --- | --- | --- |
| `/images/angra-buceo.jpeg` | 1280 × 1120 | 121408 |
| `/images/angra-grupo.jpg` | 961 × 479 | 147124 |
| `/images/angra-nado.jpg` | 879 × 521 | 125510 |
| `/images/angra-tabla.jpg` | 1125 × 634 | 174515 |
| `/images/angra-travesia.jpg` | 1131 × 639 | 161643 |
| `/images/verano-argentina.png` | 2160 × 720 | 2348040 |
| `/images/a-la-deriva-logo-oficial.png` | 942 × 574 | 148465 |
| `/images/brasil-nadadores-boyas.jpg` | 879 × 521 | 125510 |
| `/images/playa-brasil.png` | 2160 × 720 | 2462058 |
| `/images/buzo-sin-distintivo.png` | 451 × 248 | 166664 |
| `/images/buzo.jpg` | 451 × 248 | 47613 |
| `/images/caroydami-playa.jpg` | 1117 × 632 | 120028 |
| `/images/dos-nadadoras-en-el-mar.jpg` | 709 × 518 | 85392 |
| `/images/gorra-sin-distintivo.png` | 451 × 232 | 154510 |
| `/images/gorra.jpg` | 451 × 232 | 41983 |
| `/images/inicio-mar.jpg` | 1070 × 600 | 144547 |
| `/images/inicio-nado-submarino.jpg` | 1600 × 1200 | 436679 |
| `/images/costa-mar-del-plata.png` | 2160 × 720 | 2453729 |
| `/images/mdq-abrazo-agua.jpg` | 1114 × 635 | 165368 |
| `/images/mdq-banner-abrazo.jpg` | 1114 × 635 | 165368 |
| `/images/mdq-comunidad-playa.jpg` | 1920 × 1280 | 294044 |
| `/images/mdq-entrenamiento-mar.jpg` | 1132 × 643 | 166639 |
| `/images/mdq-nado-grupal.jpg` | 1125 × 624 | 199963 |
| `/images/mercadito-costa-panoramica.png` | 2160 × 720 | 2239315 |
| `/images/mercadito-mar.jpg` | 557 × 306 | 82554 |
| `/images/mercadito-olas.jpg` | 85 × 72 | 2252 |
| `/images/piluso-sin-distintivo.png` | 451 × 232 | 159540 |
| `/images/piluso.jpg` | 451 × 232 | 45178 |
| `/images/remera-sin-distintivo.png` | 451 × 248 | 193209 |
| `/images/remera.jpg` | 451 × 248 | 56189 |
| `/images/atardecer-costero.png` | 2160 × 720 | 2349400 |
| `/images/verano-caleta-abrazo.jpg` | 1114 × 635 | 165368 |
| `/images/verano-caleta-nadadores-olas.jpeg` | 1196 × 673 | 65199 |
| `/images/verano-caleta.jpeg` | 1196 × 673 | 90096 |
| `/images/verano-grupo-boyas.jpeg` | 1280 × 720 | 84342 |
| `/images/verano-nado.jpg` | 1113 × 624 | 137295 |
| `/images/verano-olas.jpeg` | 1196 × 673 | 65199 |

## Recursos no recuperados

Ninguno.
