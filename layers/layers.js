var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Administrasi_Padang_1 = new ol.format.GeoJSON();
var features_Administrasi_Padang_1 = format_Administrasi_Padang_1.readFeatures(json_Administrasi_Padang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Administrasi_Padang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Administrasi_Padang_1.addFeatures(features_Administrasi_Padang_1);
var lyr_Administrasi_Padang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Administrasi_Padang_1, 
                style: style_Administrasi_Padang_1,
                popuplayertitle: 'Administrasi_Padang',
                interactive: true,
                title: '<img src="styles/legend/Administrasi_Padang_1.png" /> Administrasi_Padang'
            });
var format_Keterjangkauanshp_2 = new ol.format.GeoJSON();
var features_Keterjangkauanshp_2 = format_Keterjangkauanshp_2.readFeatures(json_Keterjangkauanshp_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Keterjangkauanshp_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Keterjangkauanshp_2.addFeatures(features_Keterjangkauanshp_2);
var lyr_Keterjangkauanshp_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Keterjangkauanshp_2, 
                style: style_Keterjangkauanshp_2,
                popuplayertitle: 'Keterjangkauanshp',
                interactive: true,
    title: 'Keterjangkauanshp<br />\
    <img src="styles/legend/Keterjangkauanshp_2_0.png" /> Cukup dekat<br />\
    <img src="styles/legend/Keterjangkauanshp_2_1.png" /> Masih terjangkau<br />\
    <img src="styles/legend/Keterjangkauanshp_2_2.png" /> Sangat dekat<br />' });
var format_buffer_spatial_join_shp_3 = new ol.format.GeoJSON();
var features_buffer_spatial_join_shp_3 = format_buffer_spatial_join_shp_3.readFeatures(json_buffer_spatial_join_shp_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_buffer_spatial_join_shp_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buffer_spatial_join_shp_3.addFeatures(features_buffer_spatial_join_shp_3);
var lyr_buffer_spatial_join_shp_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buffer_spatial_join_shp_3, 
                style: style_buffer_spatial_join_shp_3,
                popuplayertitle: 'buffer_spatial_join_shp',
                interactive: true,
    title: 'buffer_spatial_join_shp<br />\
    <img src="styles/legend/buffer_spatial_join_shp_3_0.png" /> 100.00000000000<br />\
    <img src="styles/legend/buffer_spatial_join_shp_3_1.png" /> 250.00000000000<br />\
    <img src="styles/legend/buffer_spatial_join_shp_3_2.png" /> 500.00000000000<br />' });
var format_Jaringan_Jalan_4 = new ol.format.GeoJSON();
var features_Jaringan_Jalan_4 = format_Jaringan_Jalan_4.readFeatures(json_Jaringan_Jalan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jaringan_Jalan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jaringan_Jalan_4.addFeatures(features_Jaringan_Jalan_4);
var lyr_Jaringan_Jalan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jaringan_Jalan_4, 
                style: style_Jaringan_Jalan_4,
                popuplayertitle: 'Jaringan_Jalan',
                interactive: false,
    title: 'Jaringan_Jalan<br />\
    <img src="styles/legend/Jaringan_Jalan_4_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/Jaringan_Jalan_4_1.png" /> Jalan Lain<br />\
    <img src="styles/legend/Jaringan_Jalan_4_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/Jaringan_Jalan_4_3.png" /> Jalan Setapak<br />' });
var format_TPSTotal_Estimasi_5 = new ol.format.GeoJSON();
var features_TPSTotal_Estimasi_5 = format_TPSTotal_Estimasi_5.readFeatures(json_TPSTotal_Estimasi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPSTotal_Estimasi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPSTotal_Estimasi_5.addFeatures(features_TPSTotal_Estimasi_5);
var lyr_TPSTotal_Estimasi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPSTotal_Estimasi_5, 
                style: style_TPSTotal_Estimasi_5,
                popuplayertitle: 'TPS-Total_Estimasi',
                interactive: false,
                title: '<img src="styles/legend/TPSTotal_Estimasi_5.png" /> TPS-Total_Estimasi'
            });
var format_TPS_JENIS_4_6 = new ol.format.GeoJSON();
var features_TPS_JENIS_4_6 = format_TPS_JENIS_4_6.readFeatures(json_TPS_JENIS_4_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPS_JENIS_4_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPS_JENIS_4_6.addFeatures(features_TPS_JENIS_4_6);
var lyr_TPS_JENIS_4_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPS_JENIS_4_6, 
                style: style_TPS_JENIS_4_6,
                popuplayertitle: 'TPS_JENIS_4',
                interactive: true,
    title: 'TPS_JENIS_4<br />\
    <img src="styles/legend/TPS_JENIS_4_6_0.png" /> PEMUKIMAN MASYARAKAT<br />\
    <img src="styles/legend/TPS_JENIS_4_6_1.png" /> TERSEDIA JAM 16:00 - 05:00 WIB<br />\
    <img src="styles/legend/TPS_JENIS_4_6_2.png" /> WAJIB RETRIBUSI<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Administrasi_Padang_1.setVisible(true);lyr_Keterjangkauanshp_2.setVisible(true);lyr_buffer_spatial_join_shp_3.setVisible(true);lyr_Jaringan_Jalan_4.setVisible(true);lyr_TPSTotal_Estimasi_5.setVisible(true);lyr_TPS_JENIS_4_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Administrasi_Padang_1,lyr_Keterjangkauanshp_2,lyr_buffer_spatial_join_shp_3,lyr_Jaringan_Jalan_4,lyr_TPSTotal_Estimasi_5,lyr_TPS_JENIS_4_6];
lyr_Administrasi_Padang_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Keterjangkauanshp_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', 'Name': 'Name', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'Lattitude', 'LONGITUDE': 'Longitude', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'Titik Penempatan', 'JUMLAH_KON': 'Jumlah Kontainer', 'KETERANGAN': 'Kecamatan', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'BUFF_DIST', 'ORIG_FID': 'ORIG_FID', 'Shape_Area': 'Shape_Area', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Ar_1': 'Shape_Ar_1', 'Keterjangk': 'Keterjangkauan', });
lyr_buffer_spatial_join_shp_3.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'Name': 'Nama TPS', 'F12': 'F12', 'LATTITUDE': 'Lattitude', 'LONGITUDE': 'Longitude', 'KECAMATAN': 'Kecamatan', 'NO': 'NO', 'TITIK_PENE': 'Tititk Penempatan Kontainer', 'JUMLAH_KON': 'Jumlah Kontainer', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'Status', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'Jarak Keterjangkauan', 'ORIG_FID': 'ORIG_FID', 'Shape_Leng': 'Shape_Leng', 'OBJECTID_2': 'OBJECTID_2', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'Shape_Area': 'Shape_Area', 'Luas': 'Luas', 'Total_Est': 'Total Estimasi Yang Terlayani', 'Shape_Le_3': 'Shape_Le_3', 'Shape_Ar_1': 'Shape_Ar_1', });
lyr_Jaringan_Jalan_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_TPSTotal_Estimasi_5.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'Name': 'Nama TPS', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'Jenis Kontainer', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Luas': 'Luas', 'Total_Est': 'Total_Est', });
lyr_TPS_JENIS_4_6.set('fieldAliases', {'Name': 'Nama TPS', 'descriptio': 'descriptio', '12': '12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'Jenis Kontainer', 'STATUS': 'STATUS', });
lyr_Administrasi_Padang_1.set('fieldImages', {'OBJECTID': 'Hidden', 'KDPPUM': 'Hidden', 'NAMOBJ': 'Hidden', 'REMARK': 'Hidden', 'KDPBPS': 'Hidden', 'FCODE': 'Hidden', 'LUASWH': 'Hidden', 'UUPP': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDBBPS': 'Hidden', 'KDBPUM': 'Hidden', 'WADMKD': 'Hidden', 'WIADKD': 'Hidden', 'WADMKC': 'Hidden', 'WIADKC': 'Hidden', 'WADMKK': 'Hidden', 'WIADKK': 'Hidden', 'WADMPR': 'Hidden', 'WIADPR': 'Hidden', 'TIPADM': 'Hidden', 'SHAPE_Leng': 'Hidden', 'Shape_Le_1': 'Hidden', 'Shape_Area': 'Hidden', });
lyr_Keterjangkauanshp_2.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Leng': 'Hidden', 'Shape_Le_1': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'Hidden', 'Name': 'Hidden', 'descriptio': 'Hidden', 'F12': 'Hidden', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'Hidden', 'NO': 'Hidden', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'TextEdit', 'STATUS': 'Hidden', 'gx_media_l': 'Hidden', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'BUFF_DIST': 'Hidden', 'ORIG_FID': 'Hidden', 'Shape_Area': 'Hidden', 'Shape_Le_2': 'Hidden', 'Shape_Ar_1': 'Hidden', 'Keterjangk': 'TextEdit', });
lyr_buffer_spatial_join_shp_3.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'Name': 'TextEdit', 'F12': 'Hidden', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'NO': 'Hidden', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'Hidden', 'STATUS': 'TextEdit', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'BUFF_DIST': 'TextEdit', 'ORIG_FID': 'Hidden', 'Shape_Leng': 'Hidden', 'OBJECTID_2': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'Shape_Area': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'TextEdit', 'Shape_Le_3': 'Hidden', 'Shape_Ar_1': 'Hidden', });
lyr_Jaringan_Jalan_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_TPSTotal_Estimasi_5.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'Name': 'TextEdit', 'descriptio': 'Hidden', 'F12': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'NO': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'TextEdit', 'STATUS': 'TextEdit', 'gx_media_l': 'TextEdit', 'JUMLAH_K_1': 'TextEdit', 'TITIK_PE_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Luas': 'TextEdit', 'Total_Est': 'TextEdit', });
lyr_TPS_JENIS_4_6.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'Hidden', '12': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'TextEdit', 'STATUS': 'Hidden', });
lyr_Administrasi_Padang_1.set('fieldLabels', {});
lyr_Keterjangkauanshp_2.set('fieldLabels', {'LATTITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'TITIK_PENE': 'inline label - always visible', 'JUMLAH_KON': 'inline label - always visible', 'KETERANGAN': 'inline label - always visible', 'Keterjangk': 'inline label - always visible', });
lyr_buffer_spatial_join_shp_3.set('fieldLabels', {'Name': 'inline label - always visible', 'LATTITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'TITIK_PENE': 'inline label - always visible', 'JUMLAH_KON': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'BUFF_DIST': 'inline label - always visible', 'Total_Est': 'inline label - always visible', });
lyr_Jaringan_Jalan_4.set('fieldLabels', {'OBJECTID': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_TPSTotal_Estimasi_5.set('fieldLabels', {'Name': 'inline label - always visible', 'KETERANGAN': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'gx_media_l': 'no label', 'JUMLAH_K_1': 'no label', 'TITIK_PE_1': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Luas': 'no label', 'Total_Est': 'no label', });
lyr_TPS_JENIS_4_6.set('fieldLabels', {'Name': 'inline label - always visible', 'KETERANGAN': 'inline label - always visible', });
lyr_TPS_JENIS_4_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});