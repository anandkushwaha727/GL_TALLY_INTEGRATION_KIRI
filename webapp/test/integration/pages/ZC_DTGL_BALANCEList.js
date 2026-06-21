sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.matrix.rap.ltallyinte',
            componentId: 'ZC_DTGL_BALANCEList',
            contextPath: '/ZC_DTGL_BALANCE'
        },
        CustomPageDefinitions
    );
});