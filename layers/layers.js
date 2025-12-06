ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-81.244926, -9.940878, -76.146127, -6.674617]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Provincia_1 = new ol.format.GeoJSON();
var features_Provincia_1 = format_Provincia_1.readFeatures(json_Provincia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Provincia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincia_1.addFeatures(features_Provincia_1);
var lyr_Provincia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincia_1, 
                style: style_Provincia_1,
                popuplayertitle: 'Provincia',
                interactive: true,
    title: 'Provincia<br />\
    <img src="styles/legend/Provincia_1_0.png" /> santiago de chuco<br />' });
var format_OSM1967959_2 = new ol.format.GeoJSON();
var features_OSM1967959_2 = format_OSM1967959_2.readFeatures(json_OSM1967959_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_OSM1967959_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OSM1967959_2.addFeatures(features_OSM1967959_2);
var lyr_OSM1967959_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OSM1967959_2, 
                style: style_OSM1967959_2,
                popuplayertitle: 'OSM 1967959',
                interactive: true,
                title: '<img src="styles/legend/OSM1967959_2.png" /> OSM 1967959'
            });
var format_Departamento_3 = new ol.format.GeoJSON();
var features_Departamento_3 = format_Departamento_3.readFeatures(json_Departamento_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Departamento_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_3.addFeatures(features_Departamento_3);
var lyr_Departamento_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_3, 
                style: style_Departamento_3,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_3.png" /> Departamento'
            });
var format_distrito_4 = new ol.format.GeoJSON();
var features_distrito_4 = format_distrito_4.readFeatures(json_distrito_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_distrito_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_distrito_4.addFeatures(features_distrito_4);
var lyr_distrito_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_distrito_4, 
                style: style_distrito_4,
                popuplayertitle: 'distrito',
                interactive: true,
                title: '<img src="styles/legend/distrito_4.png" /> distrito'
            });
var format_finalie_p_5 = new ol.format.GeoJSON();
var features_finalie_p_5 = format_finalie_p_5.readFeatures(json_finalie_p_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_finalie_p_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_finalie_p_5.addFeatures(features_finalie_p_5);
var lyr_finalie_p_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_finalie_p_5, 
                style: style_finalie_p_5,
                popuplayertitle: 'final — ie_p',
                interactive: true,
                title: '<img src="styles/legend/finalie_p_5.png" /> final — ie_p'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Provincia_1.setVisible(true);lyr_OSM1967959_2.setVisible(true);lyr_Departamento_3.setVisible(true);lyr_distrito_4.setVisible(true);lyr_finalie_p_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Provincia_1,lyr_OSM1967959_2,lyr_Departamento_3,lyr_distrito_4,lyr_finalie_p_5];
lyr_Provincia_1.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_OSM1967959_2.set('fieldAliases', {'osm_id': 'osm_id', 'class': 'class', 'type': 'type', 'name': 'name', 'address': 'address', 'extratags': 'extratags', });
lyr_Departamento_3.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_distrito_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'hiper_imag': 'hiper_imag', 'hiper-vide': 'hiper-vide', 'hiper_wiki': 'hiper_wiki', });
lyr_finalie_p_5.set('fieldAliases', {'fid': 'fid', 'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_Provincia_1.set('fieldImages', {'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', });
lyr_OSM1967959_2.set('fieldImages', {'osm_id': '', 'class': '', 'type': '', 'name': '', 'address': '', 'extratags': '', });
lyr_Departamento_3.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_distrito_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'IDDIST': 'TextEdit', 'IDDPTO': 'TextEdit', 'IDPROV': 'TextEdit', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'DCTO': 'TextEdit', 'LEY': 'TextEdit', 'FECHA': 'TextEdit', 'NOM_CAP': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LE_1': 'TextEdit', 'SHAPE_AR_1': 'TextEdit', 'AREA_MINAM': 'TextEdit', 'hiper_imag': 'TextEdit', 'hiper-vide': 'TextEdit', 'hiper_wiki': 'TextEdit', });
lyr_finalie_p_5.set('fieldImages', {'fid': '', 'CODLOCAL': '', 'NOMCPSIG': '', 'FUENTE_LOC': '', 'FTE_LOCD': '', 'X_LONGITUD': '', 'Y_LATITUD': '', 'CORD_YX': '', 'NALT_LOCAL': '', 'CEN_EDU_L': '', 'CODCPSIG': '', });
lyr_Provincia_1.set('fieldLabels', {'COUNT': 'inline label - always visible', 'FIRST_IDPR': 'inline label - always visible', 'NOMBPROV': 'inline label - always visible', 'FIRST_NOMB': 'inline label - always visible', 'LAST_DCTO': 'inline label - always visible', 'LAST_LEY': 'inline label - always visible', 'FIRST_FECH': 'inline label - always visible', 'LAST_FECHA': 'inline label - always visible', 'MIN_SHAPE_': 'inline label - always visible', 'ha': 'inline label - always visible', });
lyr_OSM1967959_2.set('fieldLabels', {'osm_id': 'inline label - always visible', 'class': 'inline label - always visible', 'type': 'inline label - always visible', 'name': 'inline label - always visible', 'address': 'inline label - always visible', 'extratags': 'inline label - always visible', });
lyr_Departamento_3.set('fieldLabels', {'NOMBDEP': 'inline label - always visible', 'COUNT': 'inline label - always visible', 'FIRST_IDDP': 'inline label - always visible', 'HECTARES': 'inline label - always visible', });
lyr_distrito_4.set('fieldLabels', {'fid': 'inline label - always visible', 'OBJECTID': 'inline label - always visible', 'IDDIST': 'inline label - always visible', 'IDDPTO': 'inline label - always visible', 'IDPROV': 'inline label - always visible', 'NOMBDIST': 'inline label - always visible', 'NOMBPROV': 'inline label - always visible', 'NOMBDEP': 'inline label - always visible', 'DCTO': 'inline label - always visible', 'LEY': 'inline label - always visible', 'FECHA': 'no label', 'NOM_CAP': 'inline label - always visible', 'SHAPE_LENG': 'inline label - always visible', 'SHAPE_AREA': 'inline label - always visible', 'SHAPE_LE_1': 'inline label - always visible', 'SHAPE_AR_1': 'inline label - always visible', 'AREA_MINAM': 'inline label - always visible', 'hiper_imag': 'inline label - always visible', 'hiper-vide': 'inline label - always visible', 'hiper_wiki': 'inline label - always visible', });
lyr_finalie_p_5.set('fieldLabels', {'fid': 'inline label - always visible', 'CODLOCAL': 'inline label - always visible', 'NOMCPSIG': 'inline label - always visible', 'FUENTE_LOC': 'inline label - always visible', 'FTE_LOCD': 'inline label - always visible', 'X_LONGITUD': 'inline label - always visible', 'Y_LATITUD': 'inline label - always visible', 'CORD_YX': 'inline label - always visible', 'NALT_LOCAL': 'inline label - always visible', 'CEN_EDU_L': 'inline label - always visible', 'CODCPSIG': 'inline label - always visible', });
lyr_finalie_p_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});