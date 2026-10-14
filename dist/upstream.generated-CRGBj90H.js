var e = {
	schemaVersion: 1,
	source: {
		repository: "https://github.com/carlos-emr/carlos",
		revision: "381a938e0aa04fc71b7bbecb1669d8736b8c63dc"
	},
	screenshotEvidence: {
		date: "2026-01-16",
		revision: "381a938e0aa04fc71b7bbecb1669d8736b8c63dc",
		path: "docs/ui-tests/test-1/test-1-results.md",
		status: "historical-reference"
	},
	theme: {
		primary: "#337ab7",
		link: "#337ab7",
		border: "#ddd",
		text: "#333",
		scheduleBackground: "#486ebd",
		hour: "#3ea4e1",
		quarter: "#00a488",
		sidebarWidth: "155px",
		panelRadius: "4px"
	},
	navigation: [
		{
			key: "provider.appointmentProviderAdminDay.schedView",
			label: "Schedule",
			target: "schedule"
		},
		{
			key: "global.menu",
			label: "Menu",
			target: null
		},
		{
			key: "provider.appointmentProviderAdminDay.search",
			label: "Search",
			target: "search"
		},
		{
			key: "global.lab",
			label: "Inbox",
			target: null
		},
		{
			key: "provider.appointmentProviderAdminDay.viewLabReports",
			label: "View lab reports",
			target: null
		},
		{
			key: "global.btntickler",
			label: "Tickler",
			target: null
		},
		{
			key: "global.msg",
			label: "Msg",
			target: null
		},
		{
			key: "global.con",
			label: "Consultations",
			target: null
		},
		{
			key: "provider.mainMenu.eConsult",
			label: "eConsult",
			target: null
		},
		{
			key: "global.edoc",
			label: "eDoc",
			target: null
		},
		{
			key: "global.report",
			label: "Report",
			target: null
		},
		{
			key: "global.manageReferrals",
			label: "Ref",
			target: null
		},
		{
			key: "global.btnworkflow",
			label: "WorkFlow",
			target: null
		},
		{
			key: "provider.mainMenu.administration",
			label: "Administration",
			target: null
		},
		{
			key: "provider.mainMenu.dashboard",
			label: "Dashboard",
			target: null
		},
		{
			key: "global.help",
			label: "Help",
			target: null
		}
	],
	searchModes: [
		{
			sourceValue: "search_name",
			value: "name",
			label: "Name",
			key: "demographic.zdemographicfulltitlesearch.formName"
		},
		{
			sourceValue: "search_phone",
			value: "phone",
			label: "Phone",
			key: "demographic.zdemographicfulltitlesearch.formPhone"
		},
		{
			sourceValue: "search_dob",
			value: "dob",
			label: "DOB yyyy-mm-dd",
			key: "demographic.zdemographicfulltitlesearch.formDOB"
		},
		{
			sourceValue: "search_address",
			value: "address",
			label: "Address",
			key: "demographic.zdemographicfulltitlesearch.formAddr"
		},
		{
			sourceValue: "search_hin",
			value: "hin",
			label: "Health Ins. #",
			key: "demographic.zdemographicfulltitlesearch.formHIN"
		},
		{
			sourceValue: "search_chart_no",
			value: "chart",
			label: "Chart No",
			key: "demographic.zdemographicfulltitlesearch.formChart"
		},
		{
			sourceValue: "search_demographic_no",
			value: "demographic",
			label: "Demographic No",
			key: "demographic.zdemographicfulltitlesearch.formDemographicNo"
		},
		{
			sourceValue: "search_band_number",
			value: null,
			label: "Band #",
			key: "demographic.zdemographicfulltitlesearch.formBandNumber"
		}
	],
	panels: [
		{
			id: "demographic",
			title: "Demographic",
			key: "demographic.demographiceditdemographic.msgDemographic",
			column: "left"
		},
		{
			id: "otherContacts",
			title: "Other Contacts",
			key: "demographic.demographiceditdemographic.msgOtherContacts",
			column: "left"
		},
		{
			id: "otherContacts2",
			title: "Other Contacts",
			key: "demographic.demographiceditdemographic.msgOtherContacts",
			column: "left"
		},
		{
			id: "clinicStatus",
			title: "Clinic Status",
			key: "demographic.demographiceditdemographic.msgClinicStatus",
			column: "left"
		},
		{
			id: "alert",
			title: "Alerts",
			key: "demographic.demographiceditdemographic.formAlert",
			column: "left"
		},
		{
			id: "rxInteractionWarningLevelDisplay",
			title: "Rx Interaction Warning Level",
			key: "demographic.demographiceditdemographic.rxInteractionWarningLevel",
			column: "left"
		},
		{
			id: "paperChartIndicator",
			title: "Paper Chart",
			key: "demographic.demographiceditdemographic.paperChartIndicator",
			column: "left"
		},
		{
			id: "consent",
			title: "Consent(s)",
			key: "demographic.demographiceditdemographic.consent",
			column: "left"
		},
		{
			id: "special",
			title: "Custom",
			key: null,
			column: "left"
		},
		{
			id: "contactInformation",
			title: "Contact Information",
			key: "demographic.demographiceditdemographic.msgContactInfo",
			column: "right"
		},
		{
			id: "healthInsurance",
			title: "Health Insurance",
			key: "demographic.demographiceditdemographic.msgHealthIns",
			column: "right"
		},
		{
			id: "msgInternalProviders",
			title: "Internal Providers",
			key: "demographic.demographiceditdemographic.msgInternalProviders",
			column: "right"
		},
		{
			id: "healthCareTeam",
			title: "Health Care Team",
			key: "demographic.manageHealthCareTeam.heading",
			column: "right"
		},
		{
			id: "patientClinicStatus",
			title: "Patient Clinic Status",
			key: "demographic.demographiceditdemographic.msgPatientClinicStatus",
			column: "right"
		},
		{
			id: "notes",
			title: "Notes",
			key: "demographic.demographiceditdemographic.formNotes",
			column: "right"
		},
		{
			id: "programs",
			title: "Programs",
			key: null,
			column: "right"
		}
	],
	eformColumns: [
		{
			key: "eform.showmyform.btnFormName",
			label: "eForm Name"
		},
		{
			key: "eform.showmyform.btnSubject",
			label: "Additional Information"
		},
		{
			key: "eform.showmyform.formDate",
			label: "Modified Date"
		}
	],
	files: [
		{
			key: "messages",
			path: "src/main/resources/oscarResources_en.properties",
			sha256: "fec8a841e8961a74c7434b418546a716c2c3c00390b5f3884604c1d7007b1ce3"
		},
		{
			key: "menu",
			path: "src/main/webapp/WEB-INF/jsp/provider/mainMenu.jsp",
			sha256: "205feba53da59e964686763dc5d2737a5ca9a6faf2067e6752557ff407889a96"
		},
		{
			key: "search",
			path: "src/main/webapp/WEB-INF/jsp/demographic/zdemographicfulltitlesearch.jsp",
			sha256: "2f4efdfa2568a66b9d5254f23ff3a45b0caf02ee927f7d9d77f0eef068dbd665"
		},
		{
			key: "demographics",
			path: "src/main/webapp/WEB-INF/jsp/demographic/edit-view.jsp",
			sha256: "2a59b1e5308fd4bccc28da5bc40af00f5f86b9d2368c4d0523937ffeb2d9e9f7"
		},
		{
			key: "healthCareTeam",
			path: "src/main/webapp/WEB-INF/jsp/demographic/displayHealthCareTeam.jsp",
			sha256: "4141e041061328946a1a0ab0f1397aa5392a927a15d9bac7384a6d1fbd74f405"
		},
		{
			key: "demographicCss",
			path: "src/main/webapp/demographic/demographiceditdemographic.css",
			sha256: "a79b10e283f876c8f6f79373a2991b525f7781d161b37ef0a98e26f9d874406a"
		},
		{
			key: "globalCss",
			path: "src/main/webapp/share/css/global.css",
			sha256: "e0e1614c9e10482ff900a77b71dca9c7aa1b69f33d836796e4affcfe51881801"
		},
		{
			key: "scheduleCss",
			path: "src/main/webapp/css/receptionistapptstyle.css",
			sha256: "7041b319af45d3d72613a45ad5144e69f6a8a312c4bb4e1a38086e5ce10a7fdf"
		},
		{
			key: "encounterCss",
			path: "src/main/webapp/css/encounterStyles.css",
			sha256: "1755a86dc3235656ed65c99afcc9018bf06b1e0cbdb62df75e4b06e52e387789"
		},
		{
			key: "schedule",
			path: "src/main/webapp/WEB-INF/jsp/provider/appointmentprovideradminday.jsp",
			sha256: "208c225b7ee63cc62755fa6403c1669c1d4531b0867e18f57914a63fe311b62d"
		},
		{
			key: "eforms",
			path: "src/main/webapp/WEB-INF/jsp/eform/efmformslistadd.jsp",
			sha256: "7e8cd5593a5ee46b804ed4e6de3322cc600789dd9ba29ed317fb64d2dee213fb"
		},
		{
			key: "savedEforms",
			path: "src/main/webapp/WEB-INF/jsp/eform/efmpatientformlist.jsp",
			sha256: "3c41384b2bd5cff1b9076f8833acb49d94dbcc25a2c25e61dd86ca992080213e"
		},
		{
			key: "eformManager",
			path: "src/main/webapp/WEB-INF/jsp/eform/efmformmanager.jsp",
			sha256: "60002f03f5e4db82bd9a9fa665837d8958e5d445eda25a5eac244dffd231f3f6"
		},
		{
			key: "importPartial",
			path: "src/main/webapp/WEB-INF/jsp/eform/partials/import.jsp",
			sha256: "309bc61a21c4cb7e0461562974d7d9dbdd2912c46de96bb353e3a8f2928599f3"
		},
		{
			key: "importAction",
			path: "src/main/java/io/github/carlos_emr/carlos/eform/actions/ManageEForm2Action.java",
			sha256: "207cd3feb1342d445591ff45e6758a8a6c04d1194ddeb038ad4a53ff3f9e6e94"
		},
		{
			key: "saveAction",
			path: "src/main/java/io/github/carlos_emr/carlos/eform/actions/AddEForm2Action.java",
			sha256: "54c62e7ebf9ebb3d27bd6ba0699c2161142a6054e7e81c1806bdb2840da3ccf7"
		}
	]
};
//#endregion
export { e as t };
