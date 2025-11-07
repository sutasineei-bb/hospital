var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_hospitals_with_coordinates_1 = new ol.format.GeoJSON();
var features_hospitals_with_coordinates_1 = format_hospitals_with_coordinates_1.readFeatures(json_hospitals_with_coordinates_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hospitals_with_coordinates_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hospitals_with_coordinates_1.addFeatures(features_hospitals_with_coordinates_1);
var lyr_hospitals_with_coordinates_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hospitals_with_coordinates_1, 
                style: style_hospitals_with_coordinates_1,
                popuplayertitle: 'hospitals_with_coordinates',
                interactive: true,
                title: '<img src="styles/legend/hospitals_with_coordinates_1.png" /> hospitals_with_coordinates'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_hospitals_with_coordinates_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_hospitals_with_coordinates_1];
lyr_hospitals_with_coordinates_1.set('fieldAliases', {'hospital_name': 'hospital_name', 'address': 'address', 'postal_code': 'postal_code', 'hospital_type': 'hospital_type', 'latitude': 'latitude', 'longitude': 'longitude', 'town': 'town', });
lyr_hospitals_with_coordinates_1.set('fieldImages', {'hospital_name': 'TextEdit', 'address': 'TextEdit', 'postal_code': 'Range', 'hospital_type': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'town': 'TextEdit', });
lyr_hospitals_with_coordinates_1.set('fieldLabels', {'hospital_name': 'no label', 'address': 'no label', 'postal_code': 'no label', 'hospital_type': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'town': 'no label', });
lyr_hospitals_with_coordinates_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});