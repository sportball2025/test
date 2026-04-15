var wms_layers = [];


        var lyr_Basemap_0 = new ol.layer.Tile({
            'title': 'Base map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Traffic_1 = new ol.format.GeoJSON();
var features_Traffic_1 = format_Traffic_1.readFeatures(json_Traffic_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Traffic_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Traffic_1.addFeatures(features_Traffic_1);
var lyr_Traffic_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Traffic_1, 
                style: style_Traffic_1,
                popuplayertitle: 'Traffic',
                interactive: false,
                title: '<img src="styles/legend/Traffic_1.png" /> Traffic'
            });
var format_Locations_2 = new ol.format.GeoJSON();
var features_Locations_2 = format_Locations_2.readFeatures(json_Locations_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Locations_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Locations_2.addFeatures(features_Locations_2);
var lyr_Locations_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Locations_2, 
                style: style_Locations_2,
                popuplayertitle: 'Locations',
                interactive: true,
                title: '<img src="styles/legend/Locations_2.png" /> Locations'
            });

lyr_Basemap_0.setVisible(true);lyr_Traffic_1.setVisible(true);lyr_Locations_2.setVisible(true);
var layersList = [lyr_Basemap_0,lyr_Traffic_1,lyr_Locations_2];
lyr_Traffic_1.set('fieldAliases', {'Latitude': 'Latitude', 'longitude': 'longitude', });
lyr_Locations_2.set('fieldAliases', {'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Location Name': 'Location Name', });
lyr_Traffic_1.set('fieldImages', {'Latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_Locations_2.set('fieldImages', {'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Location Name': 'TextEdit', });
lyr_Traffic_1.set('fieldLabels', {'Latitude': 'no label', 'longitude': 'no label', });
lyr_Locations_2.set('fieldLabels', {'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Location Name': 'inline label - visible with data', });
lyr_Locations_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});