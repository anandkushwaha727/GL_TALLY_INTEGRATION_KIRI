sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/matrix/rap/ltallyinte/test/integration/pages/ZC_DTGL_BALANCEList",
	"com/matrix/rap/ltallyinte/test/integration/pages/ZC_DTGL_BALANCEObjectPage"
], function (JourneyRunner, ZC_DTGL_BALANCEList, ZC_DTGL_BALANCEObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/matrix/rap/ltallyinte') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_DTGL_BALANCEList: ZC_DTGL_BALANCEList,
			onTheZC_DTGL_BALANCEObjectPage: ZC_DTGL_BALANCEObjectPage
        },
        async: true
    });

    return runner;
});

