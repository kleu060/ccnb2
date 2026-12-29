<?
abstract readonly class CONST_MAPPING {
	public const Blacklist = [
		'Reason' => [
			'FRAUD' => [
				'ID' => 2
			],
			'DECEASED' => [
				'ID' => 3
			]
		]
	];
	public const IDBlacklist = [
		'Reason' => [
			'FRAUD' => [
				'ID' => 2
			],
			'DECEASED' => [
				'ID' => 3
			]
		],
		'Source' => [
			'UPLOAD' => [
				'ID' => 1
			],
			'GUI' => [
				'ID' => 2
			],
			'KAFKA' => [
				'ID' => 9
			]
		]
	];
	public const FILEINOUT = [
		'Status' => [
			'INIT' => [
				'ID' => 0
			],
			'FINISHED' => [
				'ID' => 1
			],
			'ERROR' => [
				'ID' => 2
			]
		]
	];
	public const CALLLIST = [
		'Status' => [
			'UNEXPORTED' => [
				'ID' => 1
			],
			'EXPORTED' => [
				'ID' => 2
			]
		]
	];
	public const JOB = [
		'TYPE' => [
			'EMAIL' => [
				'ID' => 1
			]
		],
		'STATUS' => [
			'NOTPROCESSED' => [
				'ID' => 1
			],
			'PROCESSING' => [
				'ID' => 2
			],
			'PROCESSED_SUCCESS' => [
				'ID' => 3
			],
			'PROCESSED_FAILED' => [
				'ID' => 4
			]
		]
	];
	public const DCA = [
		'SCHEDULE' => [
			'STATUS' => [
				'PROCESSING' => [
					'ID' => 1
				],
				'READY' => [
					'ID' => 2
				]
			]
		],
		'BATCH' => [
			'STATUS' => [
				'UNACKNOWLEDGED' => [
					'ID' => 2
				],
				'ACKNOWLEDGED' => [
					'ID' => 3
				]
			]
		],
		'GROUP' => [
			'STANDARD' => [
				'ID' => 1,
				'DISPLAY' => 'DCA Group Standard',
				'COL' => 'DCA_GROUP_STANDARD'
			],
			'SPDCA' => [
				'ID' => 2,
				'DISPLAY' => 'DCA Group SPDCA',
				'COL' => 'DCA_GROUP_SPDCA'
			],
			'ADHOC' => [
				'ID' => 3,
				'DISPLAY' => 'DCA Group Ad Hoc',
				'COL' => 'DCA_GROUP_ADHOC'
			]
		],
		'STATUS' => [
			'ACTIVE' => [
				'ID' => 1,
				'DISPLAY' => 'Active'
			],
			'INACTIVE' => [
				'ID' => 2,
				'DISPLAY' => 'Inactive'
			]
		]
	];
	public const BLACKLIST = [
		'TYPE' => [
			'CTOSETR' => [
				'OLDIC' => [
					'ID' => 0,
					'ETR_CODE' => 'I'
				],
				'NEWIC' => [
					'ID' => 1,
					'ETR_CODE' => 'I'
				],
				'BRN' => [
					'ID' => 2,
					'ETR_CODE' => 'B'
				]
			]
		]
	];
	public const PAYMENT = [
		'STATUSCODE' => [
			'NORMAL' => [
				'CODE' => 'N'
			],
			'REVERSAL' => [
				'CODE' => 'R'
			],
			'DELETED' => [
				'CODE' => 'D'
			]
		]
	];
	public const Dunning = [
		'OPERATORS' => [
			'INCLUDE' => [
				'ID' => 1,
				'DISPLAY' => 'Include',
				'MIN_PARAM' => 1
			],
			'EXCLUDE' => [
				'ID' => 2,
				'DISPLAY' => 'Exclude',
				'MIN_PARAM' => 1
			],
			'BIGGER' => [
				'ID' => 3,
				'DISPLAY' => '>',
				'MIN_PARAM' => 1
			],
			'BIGGER_EQUAL' => [
				'ID' => 4,
				'DISPLAY' => '>=',
				'MIN_PARAM' => 1
			],
			'EQUAL' => [
				'ID' => 5,
				'DISPLAY' => '=',
				'MIN_PARAM' => 1
			],
			'SMALLER_EQUAL' => [
				'ID' => 6,
				'DISPLAY' => '<=',
				'MIN_PARAM' => 1
			],
			'SMALLER' => [
				'ID' => 7,
				'DISPLAY' => '<',
				'MIN_PARAM' => 1
			],
			'BETWEEN' => [
				'ID' => 8,
				'DISPLAY' => 'Between (inclusive)',
				'MIN_PARAM' => 2
			]
		],
		'CRITERIA' => [
			'PAYMENT_METHOD' => [
				'ID' => 1,
				'DISPLAY' => 'Payment Method',
				'VARTYPE' => 'SELECTION',
				'ALLOWED_OPERATOR' => [5],
				'SELECTION' => [['ID'=>1, 'DISPLAY'=>'Cash'],['ID'=>2, 'DISPLAY'=>'Autopay']]
			],
			'DUNNING_FLAG' => [
				'ID' => 2,
				'DISPLAY' => 'Dunning',
				'VARTYPE' => 'BOOLEAN'
			],
			'ACC_CREATION' => [
				'ID' => 3,
				'DISPLAY' => 'Account Creation Date',
				'VARTYPE' => 'DATE',
				'ALLOWED_OPERATOR' => [3,4,6,7,8]
			],
			'ACC_STATUS' => [
				'ID' => 4,
				'DISPLAY' => 'Account Status',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [1,2]
			],
			'SUBS_STATUS' => [
				'ID' => 5,
				'DISPLAY' => 'Subscriber Status',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [1,2]
			],
			'ACC_CAT' => [
				'ID' => 6,
				'DISPLAY' => 'Account Category',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [1,2]
			],
			'CTC' => [
				'ID' => 7,
				'DISPLAY' => 'CTC',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [1,2]
			],
			'BIG' => [
				'ID' => 8,
				'DISPLAY' => 'BIG Code',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [1,2]
			],
			'NPSI' => [
				'ID' => 9,
				'DISPLAY' => 'NPSI',
				'VARTYPE' => 'MULTI_SELECTION',
				'ALLOWED_OPERATOR' => [1,5],
				'SELECTION' => [['ID'=>1, 'DISPLAY'=>'Y'],['ID'=>2, 'DISPLAY'=>'Y1'],['ID'=>3, 'DISPLAY'=>'N'],['ID'=>4, 'DISPLAY'=>'N1']]
			],
			'BILLABLE' => [
				'ID' => 10,
				'DISPLAY' => 'Billable',
				'VARTYPE' => 'BOOLEAN'
			],
			'OVERDUE_DAYS' => [
				'ID' => 11,
				'DISPLAY' => 'Overdue days',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [3,4,6,7,8]
			],
			'ACC_RISK' => [
				'ID' => 12,
				'DISPLAY' => 'Account Risk',
				'VARTYPE' => 'SELECTION',
				'ALLOWED_OPERATOR' => [5],
				'SELECTION' => [['ID'=>1, 'DISPLAY'=>'Low risk'],['ID'=>2, 'DISPLAY'=>'Mid risk'],['ID'=>3, 'DISPLAY'=>'High risk']]
			],
			'BILLCYCLE_TYPE' => [
				'ID' => 13,
				'DISPLAY' => 'Billcycle Type',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [1,2]
			],
			'WRITEOFF_STATUS' => [
				'ID' => 14,
				'DISPLAY' => 'Writeoff Status',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [5]
			],
			'WRITEOFF_TIME' => [
				'ID' => 15,
				'DISPLAY' => 'Writeoff Date',
				'VARTYPE' => 'DATE',
				'ALLOWED_OPERATOR' => [3,4,6,7,8]
			],
			'CREDITLIMIT' => [
				'ID' => 16,
				'DISPLAY' => 'Creditlimit ID',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [1,2]
			],
			'TOTAL_DUE' => [
				'ID' => 17,
				'DISPLAY' => 'Total Due',
				'VARTYPE' => 'NUMERIC',
				'ALLOWED_OPERATOR' => [3,4,6,7,8]
			],
			'REDLIST' => [
				'ID' => 18,
				'DISPLAY' => 'Redlist Flag',
				'VARTYPE' => 'BOOLEAN'
			],
			'PA' => [
				'ID' => 19,
				'DISPLAY' => 'PA Flag',
				'VARTYPE' => 'BOOLEAN'
			],
			'CBS_DUNNING' => [
				'ID' => 21,
				'DISPLAY' => 'CBS Dunning Type',
				'VARTYPE' => 'SELECTION',
				'ALLOWED_OPERATOR' => [5],
				'SELECTION' => [['ID'=>1, 'DISPLAY'=>'Retail'],['ID'=>2, 'DISPLAY'=>'BB_Home'],['ID'=>3, 'DISPLAY'=>'Device contract'],['ID'=>8, 'DISPLAY'=>'Ent Fiber']]
			],
			'SUB_STATUS_REASON' => [
				'ID' => 22,
				'DISPLAY' => 'Subscriber Status Reason',
				'VARTYPE' => 'SELECTION',
				'ALLOWED_OPERATOR' => [5],
				'SELECTION' => [['ID'=>1, 'DISPLAY'=>'000001'],['ID'=>2, 'DISPLAY'=>'000002']]
			],
			'SUB_STATUS_DETAIL' => [
				'ID' => 23,
				'DISPLAY' => 'Subscriber Status Detail',
				'VARTYPE' => 'SELECTION',
				'ALLOWED_OPERATOR' => [5],
				'SELECTION' => [['ID'=>3, 'DISPLAY'=>'VOLT_Deceased'],['ID'=>10, 'DISPLAY'=>'INVT_FRAUD'],['ID'=>11, 'DISPLAY'=>'INVT_XX']]
			]
		],
		'Disposition' => [
			'Source' => [
				'AGENT' => [
					'ID' => 1,
					'DISPLAY' => 'Agent'
				],
				'CALLRESULT' => [
					'ID' => 2,
					'DISPLAY' => 'Call Center'
				],
				'DCA' => [
					'ID' => 3,
					'DISPLAY' => 'DCA'
				],
				'OTHER' => [
					'ID' => 4,
					'DISPLAY' => 'Other'
				]
			]
		],
		'NPSI' => [
			'Y' => [
				'ID' => 1,
				'DISPLAY' => 'Y'
			],
			'Y1' => [
				'ID' => 2,
				'DISPLAY' => 'Y1'
			],
			'N' => [
				'ID' => 3,
				'DISPLAY' => 'N'
			],
			'N1' => [
				'ID' => 4,
				'DISPLAY' => 'N1'
			]
		],
		'CallGroup' => [
			'MASS' => [
				'ID' => 1,
				'DISPLAY' => 'Mass'
			],
			'CORPORATE' => [
				'ID' => 2,
				'DISPLAY' => 'Corporate'
			],
			'TEST' => [
				'ID' => 3,
				'DISPLAY' => 'Test calls'
			]
		],
		'Campaign' => [
			'Status' => [
				'ACTIVEAUTO' => [
					'ID' => 1,
					'DISPLAY' => 'Active, daily add new record automatically'
				],
				'ACTIVEMANUAL' => [
					'ID' => 2,
					'DISPLAY' => 'Active, daily add new record manually'
				],
				'INACTIVE' => [
					'ID' => 3,
					'DISPLAY' => 'Inactive, no daily new record'
				]
			],
			'Type' => [
				'INTERNAL' => [
					'ID' => 1,
					'DISPLAY' => 'Call campaign internal collection'
				],
				'DCA' => [
					'ID' => 2,
					'DISPLAY' => 'DCA'
				]
			],
			'Collection' => [
				'Status' => [
					'NEW_RECORD_CAMPAIGN' => [
						'ID' => 1,
						'DISPLAY' => 'New call acct'
					],
					'MANUAL_UPLOAD_CAMPAIGN' => [
						'ID' => 2,
						'DISPLAY' => 'Upload call acct'
					],
					'PULLBACK_START_INTERNAL' => [
						'ID' => 3,
						'DISPLAY' => 'Pull back from DCA, start internal'
					],
					'IPCC' => [
						'ID' => 4,
						'DISPLAY' => 'Call acct'
					],
					'SCHEDULE_CALLBACK' => [
						'ID' => 5,
						'DISPLAY' => 'Schd call back'
					],
					'BROKEN_PTP' => [
						'ID' => 6,
						'DISPLAY' => 'Broken PTP'
					],
					'TALKED_TO_AGENT' => [
						'ID' => 7,
						'DISPLAY' => 'Agent called'
					],
					'PUSH_DCA_END_INTERNAL' => [
						'ID' => 8,
						'DISPLAY' => 'Pushed from internal to DCA, end internal'
					],
					'EXIT_CRITERIA' => [
						'ID' => 9,
						'DISPLAY' => 'Completed call internal'
					],
					'NEW_RECORD_DCA' => [
						'ID' => 10,
						'DISPLAY' => 'New DCA acct'
					],
					'MANUAL_UPLOAD_DCA' => [
						'ID' => 11,
						'DISPLAY' => 'Upload DCA acct'
					],
					'PUSH_START_DCA' => [
						'ID' => 12,
						'DISPLAY' => 'Pushed from internal, start DCA'
					],
					'AGENT_ACCEPT_ACC' => [
						'ID' => 13,
						'DISPLAY' => 'DCA acct'
					],
					'PULLBACK_END_DCA' => [
						'ID' => 14,
						'DISPLAY' => 'Pullback, end DCA'
					],
					'DCA_END' => [
						'ID' => 15,
						'DISPLAY' => 'Completed DCA'
					]
				]
			]
		],
		'Agent' => [
			'Status' => [
				'ACTIVE' => [
					'ID' => 1,
					'DISPLAY' => 'Active'
				],
				'NEWHIRE' => [
					'ID' => 2,
					'DISPLAY' => 'Active new hire'
				],
				'INACTIVE' => [
					'ID' => 3,
					'DISPLAY' => 'Inactive'
				]
			]
		],
		'DunningVersion' => [
			'Status' => [
				'NOT_USED' => [
					'ID' => 1,
					'DISPLAY' => 'Not used'
				],
				'ACTIVE' => [
					'ID' => 2,
					'DISPLAY' => 'Active'
				],
				'SUSPEND' => [
					'ID' => 3,
					'DISPLAY' => 'Suspended'
				],
				'OBSOLETE' => [
					'ID' => 4,
					'DISPLAY' => 'Obsolete'
				]
			]
		]
	];
	public const Commission = [
		'Bucket' => [
			'AGING30' => [
				'ID' => 1,
				'DISPLAY' => 'Aging 30',
				'MINAGING' => 1,
				'GROUP' => 1
			],
			'AGING60' => [
				'ID' => 2,
				'DISPLAY' => 'Aging 60',
				'MINAGING' => 31,
				'GROUP' => 1
			],
			'AGING120' => [
				'ID' => 3,
				'DISPLAY' => 'Aging 61 - 120',
				'MINAGING' => 61,
				'GROUP' => 2
			],
			'AGING180' => [
				'ID' => 4,
				'DISPLAY' => 'Aging 121 - 180',
				'MINAGING' => 121,
				'GROUP' => 2
			],
			'AGING360' => [
				'ID' => 5,
				'DISPLAY' => 'Aging > 180',
				'MINAGING' => 181,
				'GROUP' => 2
			],
			'WRITEOFF' => [
				'ID' => 6,
				'DISPLAY' => 'Write-off',
				'MINAGING' => 361,
				'GROUP' => 2
			]
		],
		'Internal' => [
			'Bracket' => [
				'UNDER15' => [
					'ID' => 1,
					'DISPLAY' => 'Under 15000',
					'LOWERBOUND' => 0
				],
				'UNDER20' => [
					'ID' => 2,
					'DISPLAY' => 'Under 20000',
					'LOWERBOUND' => 15000
				],
				'UNDER25' => [
					'ID' => 3,
					'DISPLAY' => 'Under 25000',
					'LOWERBOUND' => 20000
				],
				'UNDER30' => [
					'ID' => 4,
					'DISPLAY' => 'Under 30000',
					'LOWERBOUND' => 25000
				],
				'UNDER35' => [
					'ID' => 5,
					'DISPLAY' => 'Under 35000',
					'LOWERBOUND' => 30000
				],
				'UNDER40' => [
					'ID' => 6,
					'DISPLAY' => 'Under 40000',
					'LOWERBOUND' => 35000
				],
				'UNDER45' => [
					'ID' => 7,
					'DISPLAY' => 'Under 45000',
					'LOWERBOUND' => 40000
				],
				'UNDER50' => [
					'ID' => 8,
					'DISPLAY' => 'Under 50000',
					'LOWERBOUND' => 45000
				],
				'UNDER55' => [
					'ID' => 9,
					'DISPLAY' => 'Under 55000',
					'LOWERBOUND' => 50000
				],
				'UNDER60' => [
					'ID' => 10,
					'DISPLAY' => 'Under 60000',
					'LOWERBOUND' => 55000
				],
				'UNDER65' => [
					'ID' => 11,
					'DISPLAY' => 'Under 65000',
					'LOWERBOUND' => 60000
				],
				'UNDER70' => [
					'ID' => 12,
					'DISPLAY' => 'Under 70000',
					'LOWERBOUND' => 65000
				],
				'UNDER75' => [
					'ID' => 13,
					'DISPLAY' => 'Under 75000',
					'LOWERBOUND' => 70000
				],
				'UNDER80' => [
					'ID' => 14,
					'DISPLAY' => 'Under 80000',
					'LOWERBOUND' => 75000
				],
				'UNDER85' => [
					'ID' => 15,
					'DISPLAY' => 'Under 85000',
					'LOWERBOUND' => 80000
				],
				'UNDER90' => [
					'ID' => 16,
					'DISPLAY' => 'Under 90000',
					'LOWERBOUND' => 85000
				],
				'UNDER95' => [
					'ID' => 17,
					'DISPLAY' => 'Under 95000',
					'LOWERBOUND' => 90000
				],
				'UNDER100' => [
					'ID' => 18,
					'DISPLAY' => 'Under 100000',
					'LOWERBOUND' => 95000
				],
				'UNDER105' => [
					'ID' => 19,
					'DISPLAY' => 'Under 105000',
					'LOWERBOUND' => 100000
				],
				'UNDER110' => [
					'ID' => 20,
					'DISPLAY' => 'Under 110000',
					'LOWERBOUND' => 105000
				],
				'UNDER115' => [
					'ID' => 21,
					'DISPLAY' => 'Under 115000',
					'LOWERBOUND' => 110000
				],
				'UNDER120' => [
					'ID' => 22,
					'DISPLAY' => 'Under 120000',
					'LOWERBOUND' => 115000
				],
				'UNDER125' => [
					'ID' => 23,
					'DISPLAY' => 'Under 125000',
					'LOWERBOUND' => 120000
				],
				'UNDER130' => [
					'ID' => 24,
					'DISPLAY' => 'Under 130000',
					'LOWERBOUND' => 125000
				],
				'UNDER135' => [
					'ID' => 25,
					'DISPLAY' => 'Under 135000',
					'LOWERBOUND' => 130000
				],
				'UNDER140' => [
					'ID' => 26,
					'DISPLAY' => 'Under 140000',
					'LOWERBOUND' => 135000
				],
				'UNDER145' => [
					'ID' => 27,
					'DISPLAY' => 'Under 145000',
					'LOWERBOUND' => 140000
				],
				'UNDER150' => [
					'ID' => 28,
					'DISPLAY' => 'Under 150000',
					'LOWERBOUND' => 145000
				],
				'UNDER155' => [
					'ID' => 29,
					'DISPLAY' => 'Under 155000',
					'LOWERBOUND' => 150000
				],
				'UNDER160' => [
					'ID' => 30,
					'DISPLAY' => 'Under 160000',
					'LOWERBOUND' => 155000
				],
				'UNDER165' => [
					'ID' => 31,
					'DISPLAY' => 'Under 165000',
					'LOWERBOUND' => 160000
				],
				'UNDER170' => [
					'ID' => 32,
					'DISPLAY' => 'Under 170000',
					'LOWERBOUND' => 165000
				],
				'UNDER175' => [
					'ID' => 33,
					'DISPLAY' => 'Under 175000',
					'LOWERBOUND' => 170000
				],
				'UNDER180' => [
					'ID' => 34,
					'DISPLAY' => 'Under 180000',
					'LOWERBOUND' => 175000
				],
				'UNDER185' => [
					'ID' => 35,
					'DISPLAY' => 'Under 185000',
					'LOWERBOUND' => 180000
				],
				'UNDER190' => [
					'ID' => 36,
					'DISPLAY' => 'Under 190000',
					'LOWERBOUND' => 185000
				],
				'UNDER195' => [
					'ID' => 37,
					'DISPLAY' => 'Under 195000',
					'LOWERBOUND' => 190000
				],
				'UNDER200' => [
					'ID' => 38,
					'DISPLAY' => 'Under 200000',
					'LOWERBOUND' => 195000
				],
				'UNDER205' => [
					'ID' => 39,
					'DISPLAY' => 'Under 205000',
					'LOWERBOUND' => 200000
				],
				'UNDER210' => [
					'ID' => 40,
					'DISPLAY' => 'Under 210000',
					'LOWERBOUND' => 205000
				],
				'UNDER215' => [
					'ID' => 41,
					'DISPLAY' => 'Under 215000',
					'LOWERBOUND' => 210000
				],
				'UNDER220' => [
					'ID' => 42,
					'DISPLAY' => 'Under 220000',
					'LOWERBOUND' => 215000
				],
				'UNDER225' => [
					'ID' => 43,
					'DISPLAY' => 'Under 225000',
					'LOWERBOUND' => 220000
				],
				'UNDER230' => [
					'ID' => 44,
					'DISPLAY' => 'Under 230000',
					'LOWERBOUND' => 225000
				],
				'UNDER235' => [
					'ID' => 45,
					'DISPLAY' => 'Under 235000',
					'LOWERBOUND' => 230000
				],
				'UNDER240' => [
					'ID' => 46,
					'DISPLAY' => 'Under 240000',
					'LOWERBOUND' => 235000
				],
				'UNDER245' => [
					'ID' => 47,
					'DISPLAY' => 'Under 245000',
					'LOWERBOUND' => 240000
				],
				'UNDER250' => [
					'ID' => 48,
					'DISPLAY' => 'Under 250000',
					'LOWERBOUND' => 245000
				],
				'UNDER255' => [
					'ID' => 49,
					'DISPLAY' => 'Under 255000',
					'LOWERBOUND' => 250000
				],
				'UNDER260' => [
					'ID' => 50,
					'DISPLAY' => 'Under 260000',
					'LOWERBOUND' => 255000
				],
				'UNDER265' => [
					'ID' => 51,
					'DISPLAY' => 'Under 265000',
					'LOWERBOUND' => 260000
				],
				'UNDER270' => [
					'ID' => 52,
					'DISPLAY' => 'Under 270000',
					'LOWERBOUND' => 265000
				],
				'UNDER275' => [
					'ID' => 53,
					'DISPLAY' => 'Under 275000',
					'LOWERBOUND' => 270000
				],
				'UNDER280' => [
					'ID' => 54,
					'DISPLAY' => 'Under 280000',
					'LOWERBOUND' => 275000
				],
				'UNDER285' => [
					'ID' => 55,
					'DISPLAY' => 'Under 285000',
					'LOWERBOUND' => 280000
				],
				'UNDER290' => [
					'ID' => 56,
					'DISPLAY' => 'Under 290000',
					'LOWERBOUND' => 285000
				],
				'UNDER295' => [
					'ID' => 57,
					'DISPLAY' => 'Under 295000',
					'LOWERBOUND' => 290000
				],
				'UNDER300' => [
					'ID' => 58,
					'DISPLAY' => 'Under 300000',
					'LOWERBOUND' => 295000
				],
				'UNDER305' => [
					'ID' => 59,
					'DISPLAY' => 'Under 305000',
					'LOWERBOUND' => 300000
				],
				'UNDER310' => [
					'ID' => 60,
					'DISPLAY' => 'Under 310000',
					'LOWERBOUND' => 305000
				],
				'UNDER315' => [
					'ID' => 61,
					'DISPLAY' => 'Under 315000',
					'LOWERBOUND' => 310000
				],
				'UNDER320' => [
					'ID' => 62,
					'DISPLAY' => 'Under 320000',
					'LOWERBOUND' => 315000
				],
				'UNDER325' => [
					'ID' => 63,
					'DISPLAY' => 'Under 325000',
					'LOWERBOUND' => 320000
				],
				'UNDER330' => [
					'ID' => 64,
					'DISPLAY' => 'Under 330000',
					'LOWERBOUND' => 325000
				],
				'UNDER335' => [
					'ID' => 65,
					'DISPLAY' => 'Under 335000',
					'LOWERBOUND' => 330000
				],
				'UNDER340' => [
					'ID' => 66,
					'DISPLAY' => 'Under 340000',
					'LOWERBOUND' => 335000
				],
				'UNDER345' => [
					'ID' => 67,
					'DISPLAY' => 'Under 345000',
					'LOWERBOUND' => 340000
				],
				'UNDER350' => [
					'ID' => 68,
					'DISPLAY' => 'Under 350000',
					'LOWERBOUND' => 345000
				],
				'UNDER355' => [
					'ID' => 69,
					'DISPLAY' => 'Under 355000',
					'LOWERBOUND' => 350000
				],
				'UNDER360' => [
					'ID' => 70,
					'DISPLAY' => 'Under 360000',
					'LOWERBOUND' => 355000
				],
				'UNDER365' => [
					'ID' => 71,
					'DISPLAY' => 'Under 365000',
					'LOWERBOUND' => 360000
				],
				'UNDER370' => [
					'ID' => 72,
					'DISPLAY' => 'Under 370000',
					'LOWERBOUND' => 365000
				],
				'UNDER375' => [
					'ID' => 73,
					'DISPLAY' => 'Under 375000',
					'LOWERBOUND' => 370000
				],
				'UNDER380' => [
					'ID' => 74,
					'DISPLAY' => 'Under 380000',
					'LOWERBOUND' => 375000
				],
				'UNDER385' => [
					'ID' => 75,
					'DISPLAY' => 'Under 385000',
					'LOWERBOUND' => 380000
				],
				'UNDER390' => [
					'ID' => 76,
					'DISPLAY' => 'Under 390000',
					'LOWERBOUND' => 385000
				],
				'UNDER395' => [
					'ID' => 77,
					'DISPLAY' => 'Under 395000',
					'LOWERBOUND' => 390000
				],
				'UNDER400' => [
					'ID' => 78,
					'DISPLAY' => 'Under 400000',
					'LOWERBOUND' => 395000
				],
				'UNDER405' => [
					'ID' => 79,
					'DISPLAY' => 'Under 405000',
					'LOWERBOUND' => 400000
				],
				'UNDER410' => [
					'ID' => 80,
					'DISPLAY' => 'Under 410000',
					'LOWERBOUND' => 405000
				],
				'UNDER415' => [
					'ID' => 81,
					'DISPLAY' => 'Under 415000',
					'LOWERBOUND' => 410000
				],
				'UNDER420' => [
					'ID' => 82,
					'DISPLAY' => 'Under 420000',
					'LOWERBOUND' => 415000
				],
				'UNDER425' => [
					'ID' => 83,
					'DISPLAY' => 'Under 425000',
					'LOWERBOUND' => 420000
				],
				'UNDER430' => [
					'ID' => 84,
					'DISPLAY' => 'Under 430000',
					'LOWERBOUND' => 425000
				],
				'UNDER435' => [
					'ID' => 85,
					'DISPLAY' => 'Under 435000',
					'LOWERBOUND' => 430000
				],
				'UNDER440' => [
					'ID' => 86,
					'DISPLAY' => 'Under 440000',
					'LOWERBOUND' => 435000
				],
				'UNDER445' => [
					'ID' => 87,
					'DISPLAY' => 'Under 445000',
					'LOWERBOUND' => 440000
				],
				'UNDER450' => [
					'ID' => 88,
					'DISPLAY' => 'Under 450000',
					'LOWERBOUND' => 445000
				],
				'UNDER455' => [
					'ID' => 89,
					'DISPLAY' => 'Under 455000',
					'LOWERBOUND' => 450000
				],
				'UNDER460' => [
					'ID' => 90,
					'DISPLAY' => 'Under 460000',
					'LOWERBOUND' => 455000
				],
				'UNDER465' => [
					'ID' => 91,
					'DISPLAY' => 'Under 465000',
					'LOWERBOUND' => 460000
				],
				'UNDER470' => [
					'ID' => 92,
					'DISPLAY' => 'Under 470000',
					'LOWERBOUND' => 465000
				],
				'UNDER475' => [
					'ID' => 93,
					'DISPLAY' => 'Under 475000',
					'LOWERBOUND' => 470000
				],
				'UNDER480' => [
					'ID' => 94,
					'DISPLAY' => 'Under 480000',
					'LOWERBOUND' => 475000
				],
				'UNDER485' => [
					'ID' => 95,
					'DISPLAY' => 'Under 485000',
					'LOWERBOUND' => 480000
				],
				'UNDER490' => [
					'ID' => 96,
					'DISPLAY' => 'Under 490000',
					'LOWERBOUND' => 485000
				],
				'UNDER495' => [
					'ID' => 97,
					'DISPLAY' => 'Under 495000',
					'LOWERBOUND' => 490000
				],
				'UNDER500' => [
					'ID' => 98,
					'DISPLAY' => 'Under 500000',
					'LOWERBOUND' => 495000
				],
				'UNDER505' => [
					'ID' => 99,
					'DISPLAY' => 'Under 505000',
					'LOWERBOUND' => 500000
				],
				'UNDER510' => [
					'ID' => 100,
					'DISPLAY' => 'Under 510000',
					'LOWERBOUND' => 505000
				],
				'UNDER515' => [
					'ID' => 101,
					'DISPLAY' => 'Under 515000',
					'LOWERBOUND' => 510000
				],
				'UNDER520' => [
					'ID' => 102,
					'DISPLAY' => 'Under 520000',
					'LOWERBOUND' => 515000
				],
				'UNDER525' => [
					'ID' => 103,
					'DISPLAY' => 'Under 525000',
					'LOWERBOUND' => 520000
				],
				'UNDER530' => [
					'ID' => 104,
					'DISPLAY' => 'Under 530000',
					'LOWERBOUND' => 525000
				],
				'UNDER535' => [
					'ID' => 105,
					'DISPLAY' => 'Under 535000',
					'LOWERBOUND' => 530000
				],
				'UNDER540' => [
					'ID' => 106,
					'DISPLAY' => 'Under 540000',
					'LOWERBOUND' => 535000
				],
				'UNDER545' => [
					'ID' => 107,
					'DISPLAY' => 'Under 545000',
					'LOWERBOUND' => 540000
				],
				'UNDER550' => [
					'ID' => 108,
					'DISPLAY' => 'Under 550000',
					'LOWERBOUND' => 545000
				],
				'UNDER555' => [
					'ID' => 109,
					'DISPLAY' => 'Under 555000',
					'LOWERBOUND' => 550000
				],
				'UNDER560' => [
					'ID' => 110,
					'DISPLAY' => 'Under 560000',
					'LOWERBOUND' => 555000
				],
				'UNDER565' => [
					'ID' => 111,
					'DISPLAY' => 'Under 565000',
					'LOWERBOUND' => 560000
				],
				'UNDER570' => [
					'ID' => 112,
					'DISPLAY' => 'Under 570000',
					'LOWERBOUND' => 565000
				],
				'UNDER575' => [
					'ID' => 113,
					'DISPLAY' => 'Under 575000',
					'LOWERBOUND' => 570000
				],
				'UNDER580' => [
					'ID' => 114,
					'DISPLAY' => 'Under 580000',
					'LOWERBOUND' => 575000
				],
				'UNDER585' => [
					'ID' => 115,
					'DISPLAY' => 'Under 585000',
					'LOWERBOUND' => 580000
				],
				'UNDER590' => [
					'ID' => 116,
					'DISPLAY' => 'Under 590000',
					'LOWERBOUND' => 585000
				],
				'UNDER595' => [
					'ID' => 117,
					'DISPLAY' => 'Under 595000',
					'LOWERBOUND' => 590000
				],
				'UNDER600' => [
					'ID' => 118,
					'DISPLAY' => 'Under 600000',
					'LOWERBOUND' => 595000
				],
				'UNDER605' => [
					'ID' => 119,
					'DISPLAY' => 'Under 605000',
					'LOWERBOUND' => 600000
				],
				'UNDER610' => [
					'ID' => 120,
					'DISPLAY' => 'Under 610000',
					'LOWERBOUND' => 605000
				],
				'UNDER615' => [
					'ID' => 121,
					'DISPLAY' => 'Under 615000',
					'LOWERBOUND' => 610000
				],
				'UNDER620' => [
					'ID' => 122,
					'DISPLAY' => 'Under 620000',
					'LOWERBOUND' => 615000
				],
				'UNDER625' => [
					'ID' => 123,
					'DISPLAY' => 'Under 625000',
					'LOWERBOUND' => 620000
				],
				'UNDER630' => [
					'ID' => 124,
					'DISPLAY' => 'Under 630000',
					'LOWERBOUND' => 625000
				],
				'UNDER635' => [
					'ID' => 125,
					'DISPLAY' => 'Under 635000',
					'LOWERBOUND' => 630000
				],
				'UNDER640' => [
					'ID' => 126,
					'DISPLAY' => 'Under 640000',
					'LOWERBOUND' => 635000
				],
				'UNDER645' => [
					'ID' => 127,
					'DISPLAY' => 'Under 645000',
					'LOWERBOUND' => 640000
				],
				'UNDER650' => [
					'ID' => 128,
					'DISPLAY' => 'Under 650000',
					'LOWERBOUND' => 645000
				],
				'UNDER655' => [
					'ID' => 129,
					'DISPLAY' => 'Under 655000',
					'LOWERBOUND' => 650000
				],
				'UNDER660' => [
					'ID' => 130,
					'DISPLAY' => 'Under 660000',
					'LOWERBOUND' => 655000
				],
				'UNDER665' => [
					'ID' => 131,
					'DISPLAY' => 'Under 665000',
					'LOWERBOUND' => 660000
				],
				'UNDER670' => [
					'ID' => 132,
					'DISPLAY' => 'Under 670000',
					'LOWERBOUND' => 665000
				],
				'UNDER675' => [
					'ID' => 133,
					'DISPLAY' => 'Under 675000',
					'LOWERBOUND' => 670000
				],
				'UNDER680' => [
					'ID' => 134,
					'DISPLAY' => 'Under 680000',
					'LOWERBOUND' => 675000
				],
				'UNDER685' => [
					'ID' => 135,
					'DISPLAY' => 'Under 685000',
					'LOWERBOUND' => 680000
				],
				'UNDER690' => [
					'ID' => 136,
					'DISPLAY' => 'Under 690000',
					'LOWERBOUND' => 685000
				],
				'UNDER695' => [
					'ID' => 137,
					'DISPLAY' => 'Under 695000',
					'LOWERBOUND' => 690000
				],
				'UNDER700' => [
					'ID' => 138,
					'DISPLAY' => 'Under 700000',
					'LOWERBOUND' => 695000
				],
				'UNDER705' => [
					'ID' => 139,
					'DISPLAY' => 'Under 705000',
					'LOWERBOUND' => 700000
				],
				'UNDER710' => [
					'ID' => 140,
					'DISPLAY' => 'Under 710000',
					'LOWERBOUND' => 705000
				],
				'UNDER715' => [
					'ID' => 141,
					'DISPLAY' => 'Under 715000',
					'LOWERBOUND' => 710000
				],
				'UNDER720' => [
					'ID' => 142,
					'DISPLAY' => 'Under 720000',
					'LOWERBOUND' => 715000
				],
				'UNDER725' => [
					'ID' => 143,
					'DISPLAY' => 'Under 725000',
					'LOWERBOUND' => 720000
				],
				'UNDER730' => [
					'ID' => 144,
					'DISPLAY' => 'Under 730000',
					'LOWERBOUND' => 725000
				],
				'UNDER735' => [
					'ID' => 145,
					'DISPLAY' => 'Under 735000',
					'LOWERBOUND' => 730000
				],
				'UNDER740' => [
					'ID' => 146,
					'DISPLAY' => 'Under 740000',
					'LOWERBOUND' => 735000
				],
				'UNDER745' => [
					'ID' => 147,
					'DISPLAY' => 'Under 745000',
					'LOWERBOUND' => 740000
				],
				'UNDER750' => [
					'ID' => 148,
					'DISPLAY' => 'Under 750000',
					'LOWERBOUND' => 745000
				],
				'UNDER755' => [
					'ID' => 149,
					'DISPLAY' => 'Under 755000',
					'LOWERBOUND' => 750000
				],
				'UNDER760' => [
					'ID' => 150,
					'DISPLAY' => 'Under 760000',
					'LOWERBOUND' => 755000
				],
				'UNDER765' => [
					'ID' => 151,
					'DISPLAY' => 'Under 765000',
					'LOWERBOUND' => 760000
				],
				'UNDER770' => [
					'ID' => 152,
					'DISPLAY' => 'Under 770000',
					'LOWERBOUND' => 765000
				],
				'UNDER775' => [
					'ID' => 153,
					'DISPLAY' => 'Under 775000',
					'LOWERBOUND' => 770000
				],
				'UNDER780' => [
					'ID' => 154,
					'DISPLAY' => 'Under 780000',
					'LOWERBOUND' => 775000
				],
				'UNDER785' => [
					'ID' => 155,
					'DISPLAY' => 'Under 785000',
					'LOWERBOUND' => 780000
				],
				'UNDER790' => [
					'ID' => 156,
					'DISPLAY' => 'Under 790000',
					'LOWERBOUND' => 785000
				],
				'UNDER795' => [
					'ID' => 157,
					'DISPLAY' => 'Under 795000',
					'LOWERBOUND' => 790000
				],
				'UNDER800' => [
					'ID' => 158,
					'DISPLAY' => 'Under 800000',
					'LOWERBOUND' => 795000
				],
				'UNDER805' => [
					'ID' => 159,
					'DISPLAY' => 'Under 805000',
					'LOWERBOUND' => 800000
				],
				'UNDER810' => [
					'ID' => 160,
					'DISPLAY' => 'Under 810000',
					'LOWERBOUND' => 805000
				],
				'UNDER815' => [
					'ID' => 161,
					'DISPLAY' => 'Under 815000',
					'LOWERBOUND' => 810000
				],
				'UNDER820' => [
					'ID' => 162,
					'DISPLAY' => 'Under 820000',
					'LOWERBOUND' => 815000
				],
				'UNDER825' => [
					'ID' => 163,
					'DISPLAY' => 'Under 825000',
					'LOWERBOUND' => 820000
				],
				'UNDER830' => [
					'ID' => 164,
					'DISPLAY' => 'Under 830000',
					'LOWERBOUND' => 825000
				],
				'UNDER835' => [
					'ID' => 165,
					'DISPLAY' => 'Under 835000',
					'LOWERBOUND' => 830000
				],
				'UNDER840' => [
					'ID' => 166,
					'DISPLAY' => 'Under 840000',
					'LOWERBOUND' => 835000
				],
				'UNDER845' => [
					'ID' => 167,
					'DISPLAY' => 'Under 845000',
					'LOWERBOUND' => 840000
				],
				'UNDER850' => [
					'ID' => 168,
					'DISPLAY' => 'Under 850000',
					'LOWERBOUND' => 845000
				],
				'UNDER855' => [
					'ID' => 169,
					'DISPLAY' => 'Under 855000',
					'LOWERBOUND' => 850000
				],
				'UNDER860' => [
					'ID' => 170,
					'DISPLAY' => 'Under 860000',
					'LOWERBOUND' => 855000
				],
				'UNDER865' => [
					'ID' => 171,
					'DISPLAY' => 'Under 865000',
					'LOWERBOUND' => 860000
				],
				'UNDER870' => [
					'ID' => 172,
					'DISPLAY' => 'Under 870000',
					'LOWERBOUND' => 865000
				],
				'UNDER875' => [
					'ID' => 173,
					'DISPLAY' => 'Under 875000',
					'LOWERBOUND' => 870000
				],
				'UNDER880' => [
					'ID' => 174,
					'DISPLAY' => 'Under 880000',
					'LOWERBOUND' => 875000
				],
				'UNDER885' => [
					'ID' => 175,
					'DISPLAY' => 'Under 885000',
					'LOWERBOUND' => 880000
				],
				'UNDER890' => [
					'ID' => 176,
					'DISPLAY' => 'Under 890000',
					'LOWERBOUND' => 885000
				],
				'UNDER895' => [
					'ID' => 177,
					'DISPLAY' => 'Under 895000',
					'LOWERBOUND' => 890000
				],
				'UNDER900' => [
					'ID' => 178,
					'DISPLAY' => 'Under 900000',
					'LOWERBOUND' => 895000
				],
				'UNDER905' => [
					'ID' => 179,
					'DISPLAY' => 'Under 905000',
					'LOWERBOUND' => 900000
				],
				'UNDER910' => [
					'ID' => 180,
					'DISPLAY' => 'Under 910000',
					'LOWERBOUND' => 905000
				],
				'UNDER915' => [
					'ID' => 181,
					'DISPLAY' => 'Under 915000',
					'LOWERBOUND' => 910000
				],
				'UNDER920' => [
					'ID' => 182,
					'DISPLAY' => 'Under 920000',
					'LOWERBOUND' => 915000
				],
				'UNDER925' => [
					'ID' => 183,
					'DISPLAY' => 'Under 925000',
					'LOWERBOUND' => 920000
				],
				'UNDER930' => [
					'ID' => 184,
					'DISPLAY' => 'Under 930000',
					'LOWERBOUND' => 925000
				],
				'UNDER935' => [
					'ID' => 185,
					'DISPLAY' => 'Under 935000',
					'LOWERBOUND' => 930000
				],
				'UNDER940' => [
					'ID' => 186,
					'DISPLAY' => 'Under 940000',
					'LOWERBOUND' => 935000
				],
				'UNDER945' => [
					'ID' => 187,
					'DISPLAY' => 'Under 945000',
					'LOWERBOUND' => 940000
				],
				'UNDER950' => [
					'ID' => 188,
					'DISPLAY' => 'Under 950000',
					'LOWERBOUND' => 945000
				],
				'UNDER955' => [
					'ID' => 189,
					'DISPLAY' => 'Under 955000',
					'LOWERBOUND' => 950000
				],
				'UNDER960' => [
					'ID' => 190,
					'DISPLAY' => 'Under 960000',
					'LOWERBOUND' => 955000
				],
				'UNDER965' => [
					'ID' => 191,
					'DISPLAY' => 'Under 965000',
					'LOWERBOUND' => 960000
				],
				'UNDER970' => [
					'ID' => 192,
					'DISPLAY' => 'Under 970000',
					'LOWERBOUND' => 965000
				],
				'UNDER975' => [
					'ID' => 193,
					'DISPLAY' => 'Under 975000',
					'LOWERBOUND' => 970000
				],
				'UNDER980' => [
					'ID' => 194,
					'DISPLAY' => 'Under 980000',
					'LOWERBOUND' => 975000
				],
				'UNDER985' => [
					'ID' => 195,
					'DISPLAY' => 'Under 985000',
					'LOWERBOUND' => 980000
				],
				'UNDER990' => [
					'ID' => 196,
					'DISPLAY' => 'Under 990000',
					'LOWERBOUND' => 985000
				],
				'MAX' => [
					'ID' => 197,
					'DISPLAY' => '990000 or more',
					'LOWERBOUND' => 990000
				]
			]
		],
		'DCA' => [
			'Bracket' => [
				'UNDER200K' => [
					'ID' => 1,
					'DISPLAY' => 'Under 200,000',
					'LOWERBOUND' => 0
				],
				'UNDER250K' => [
					'ID' => 2,
					'DISPLAY' => 'Under 250,000',
					'LOWERBOUND' => 200000
				],
				'UNDER300K' => [
					'ID' => 3,
					'DISPLAY' => 'Under 300,000',
					'LOWERBOUND' => 250000
				],
				'UNDER350K' => [
					'ID' => 4,
					'DISPLAY' => 'Under 350,000',
					'LOWERBOUND' => 300000
				],
				'UNDER400K' => [
					'ID' => 5,
					'DISPLAY' => 'Under 400,000',
					'LOWERBOUND' => 350000
				],
				'MAX' => [
					'ID' => 6,
					'DISPLAY' => '400,000 or more',
					'LOWERBOUND' => 400000
				]
			]
		],
		'Version' => [
			'Status' => [
				'ACTIVE' => [
					'ID' => 1,
					'DISPLAY' => 'Active'
				],
				'INACTIVE' => [
					'ID' => 2,
					'DISPLAY' => 'Inactive'
				],
				'NOT_USED' => [
					'ID' => 3,
					'DISPLAY' => 'Not used'
				]
			]
		]
	];
	public const Account = [
		'Status' => [
			'ACTIVE' => [
				'ID' => 2,
				'DISPLAY' => 'Active'
			],
			'TERM' => [
				'ID' => 9,
				'DISPLAY' => 'Terminated'
			]
		],
		'DispositionCode' => [
			'LM' => [
				'ID' => 1,
				'CODE' => 'LM',
				'DISPLAY' => 'Left message'
			],
			'PTP' => [
				'ID' => 2,
				'CODE' => 'PTP',
				'DISPLAY' => 'Promise to pay'
			],
			'PTP3' => [
				'ID' => 3,
				'CODE' => 'PTP3',
				'DISPLAY' => 'Promise to pay in 3 days'
			],
			'PTP5' => [
				'ID' => 4,
				'CODE' => 'PTP5',
				'DISPLAY' => 'Promise to pay in 5 days'
			],
			'PTP7' => [
				'ID' => 5,
				'CODE' => 'PTP7',
				'DISPLAY' => 'Promise to pay in 7 days'
			],
			'DC' => [
				'ID' => 6,
				'CODE' => 'DC',
				'DISPLAY' => 'Deceased (confirmed)'
			],
			'DNC' => [
				'ID' => 7,
				'CODE' => 'DNC',
				'DISPLAY' => 'Deceased (not confirmed)'
			],
			'CFP' => [
				'ID' => 8,
				'CODE' => 'CFP',
				'DISPLAY' => 'Collected full payment'
			],
			'CPP' => [
				'ID' => 9,
				'CODE' => 'CPP',
				'DISPLAY' => 'Collected partial payment'
			],
			'PF' => [
				'ID' => 10,
				'CODE' => 'PF',
				'DISPLAY' => 'Paid full'
			],
			'PAP' => [
				'ID' => 11,
				'CODE' => 'PAP',
				'DISPLAY' => 'Payment agreement plan'
			],
			'SC' => [
				'ID' => 12,
				'CODE' => 'SC',
				'DISPLAY' => 'Schedule call back'
			],
			'SFR' => [
				'ID' => 13,
				'CODE' => 'SFR',
				'DISPLAY' => 'Suspected fraud registration'
			],
			'BD' => [
				'ID' => 14,
				'CODE' => 'BD',
				'DISPLAY' => 'Bill dispute'
			],
			'RD' => [
				'ID' => 15,
				'CODE' => 'RD',
				'DISPLAY' => 'Red list tagging'
			],
			'WA' => [
				'ID' => 16,
				'CODE' => 'WA',
				'DISPLAY' => 'Wrong assignment'
			],
			'KAM' => [
				'ID' => 17,
				'CODE' => 'KAM',
				'DISPLAY' => 'Key account management'
			],
			'FAIL' => [
				'ID' => 18,
				'CODE' => 'FAIL',
				'DISPLAY' => 'Fail update disposition'
			],
			'SFO' => [
				'ID' => 19,
				'CODE' => 'SFO',
				'DISPLAY' => 'Suspected fraud others'
			],
			'ULN' => [
				'ID' => 20,
				'CODE' => 'ULN',
				'DISPLAY' => 'Landline unattended'
			],
			'V' => [
				'ID' => 21,
				'CODE' => 'V',
				'DISPLAY' => 'User answering machine'
			],
			'B' => [
				'ID' => 22,
				'CODE' => 'B',
				'DISPLAY' => 'Landline busy'
			],
			'F' => [
				'ID' => 23,
				'CODE' => 'F',
				'DISPLAY' => 'Fax number'
			],
			'W' => [
				'ID' => 24,
				'CODE' => 'W',
				'DISPLAY' => 'Wrong party contact'
			],
			'NOD' => [
				'ID' => 25,
				'CODE' => 'NOD',
				'DISPLAY' => 'notice of demand'
			],
			'UN' => [
				'ID' => 26,
				'CODE' => 'UN',
				'DISPLAY' => 'Unattended unanswered'
			],
			'UNT' => [
				'ID' => 27,
				'CODE' => 'UNT',
				'DISPLAY' => 'Uncontactable'
			]
		]
	];
	public const NODFILE = [
		'Status' => [
			'PROCESSING' => [
				'ID' => 0,
				'DISPLAY' => 'Processing'
			],
			'NOTDISPATCHED' => [
				'ID' => 1,
				'DISPLAY' => 'Ready for dispatch'
			],
			'DISPATCHING' => [
				'ID' => 2,
				'DISPLAY' => 'Being dispatched'
			],
			'DISPATCHED' => [
				'ID' => 3,
				'DISPLAY' => 'Dispatched'
			],
			'ERROR' => [
				'ID' => 4,
				'DISPLAY' => 'Error'
			]
		]
	];
	public const Enterprise = [
		'ExtendedData' => [
			'BAP' => [
				'ID' => 1,
				'DISPLAY' => 'BAP'
			],
			'BKK' => [
				'ID' => 2,
				'DISPLAY' => 'BKK'
			],
			'BKN' => [
				'ID' => 3,
				'DISPLAY' => 'BKN'
			],
			'BLACKBERRY' => [
				'ID' => 4,
				'DISPLAY' => 'BLACKBERRY'
			],
			'BPN' => [
				'ID' => 5,
				'DISPLAY' => 'BPN'
			],
			'BPP' => [
				'ID' => 6,
				'DISPLAY' => 'BPP'
			],
			'BRANCH' => [
				'ID' => 7,
				'DISPLAY' => 'BRANCH'
			],
			'BROADBAND' => [
				'ID' => 8,
				'DISPLAY' => 'BROADBAND'
			],
			'BROADBANDJALAN_MELAKA' => [
				'ID' => 9,
				'DISPLAY' => 'BROADBANDJALAN MELAKA'
			],
			'CARELINE' => [
				'ID' => 10,
				'DISPLAY' => 'CARELINE'
			],
			'CREDIT_CARD' => [
				'ID' => 11,
				'DISPLAY' => 'CREDIT CARD'
			],
			'CUSTOMER_SUCCESS' => [
				'ID' => 12,
				'DISPLAY' => 'CUSTOMER SUCCESS'
			],
			'CX' => [
				'ID' => 13,
				'DISPLAY' => 'CX'
			],
			'DBKL_PENGANGKUTAN' => [
				'ID' => 14,
				'DISPLAY' => 'DBKL PENGANGKUTAN'
			],
			'DEVICE_MARKETING' => [
				'ID' => 15,
				'DISPLAY' => 'DEVICE MARKETING'
			],
			'DHL_APIS' => [
				'ID' => 16,
				'DISPLAY' => 'DHL APIS'
			],
			'DHL_EXP' => [
				'ID' => 17,
				'DISPLAY' => 'DHL EXP'
			],
			'DHL_GF' => [
				'ID' => 18,
				'DISPLAY' => 'DHL GF'
			],
			'DHL_SC' => [
				'ID' => 19,
				'DISPLAY' => 'DHL SC'
			],
			'DHL_SS' => [
				'ID' => 20,
				'DISPLAY' => 'DHL SS'
			],
			'DISTRIBUTION' => [
				'ID' => 21,
				'DISPLAY' => 'DISTRIBUTION'
			],
			'EEM' => [
				'ID' => 22,
				'DISPLAY' => 'EEM'
			],
			'EMS_100' => [
				'ID' => 23,
				'DISPLAY' => 'EMS 100'
			],
			'EMS_200' => [
				'ID' => 24,
				'DISPLAY' => 'EMS 200'
			],
			'EMS_50' => [
				'ID' => 25,
				'DISPLAY' => 'EMS 50'
			],
			'ENTERPRISE_BUSINESS_AND_SOLUTIONS' => [
				'ID' => 26,
				'DISPLAY' => 'Enterprise Business & Solutions'
			],
			'ENTERPRISE_SALES' => [
				'ID' => 27,
				'DISPLAY' => 'Enterprise Sales'
			],
			'FINANCE' => [
				'ID' => 28,
				'DISPLAY' => 'FINANCE'
			],
			'GAD_TEST_SIM' => [
				'ID' => 29,
				'DISPLAY' => 'GAD test Sim'
			],
			'GATEWAY' => [
				'ID' => 30,
				'DISPLAY' => 'GATEWAY'
			],
			'HOME_2' => [
				'ID' => 31,
				'DISPLAY' => 'Home 2'
			],
			'HOME_FIBRE' => [
				'ID' => 32,
				'DISPLAY' => 'Home Fibre'
			],
			'HQ' => [
				'ID' => 33,
				'DISPLAY' => 'HQ'
			],
			'IMIGRESEN_MYIMM_NET' => [
				'ID' => 34,
				'DISPLAY' => 'IMIGRESEN MYIMM*NET'
			],
			'INFORMATION_TECHNOLOGY' => [
				'ID' => 35,
				'DISPLAY' => 'Information Technology'
			],
			'IPAD' => [
				'ID' => 36,
				'DISPLAY' => 'IPAD'
			],
			'IR_TEST_SIM' => [
				'ID' => 37,
				'DISPLAY' => 'IR Test Sim'
			],
			'IT' => [
				'ID' => 38,
				'DISPLAY' => 'IT'
			],
			'JKR_CERUN' => [
				'ID' => 39,
				'DISPLAY' => 'JKR CERUN'
			],
			'JOHOR' => [
				'ID' => 40,
				'DISPLAY' => 'JOHOR'
			],
			'JPA_INTAN' => [
				'ID' => 41,
				'DISPLAY' => 'JPA INTAN'
			],
			'JPA_PEMANDU' => [
				'ID' => 42,
				'DISPLAY' => 'JPA_PEMANDU'
			],
			'JPM_BEHUU' => [
				'ID' => 43,
				'DISPLAY' => 'JPM_BEHUU'
			],
			'JPM_BHEPMM' => [
				'ID' => 44,
				'DISPLAY' => 'JPM_BHEPMM'
			],
			'JPM_BIUPA' => [
				'ID' => 45,
				'DISPLAY' => 'JPM_BIUPA'
			],
			'JPM_BKPP' => [
				'ID' => 46,
				'DISPLAY' => 'JPM_BKPP'
			],
			'JPM_BPA' => [
				'ID' => 47,
				'DISPLAY' => 'JPM_BPA'
			],
			'JPM_BPH' => [
				'ID' => 48,
				'DISPLAY' => 'JPM_BPH'
			],
			'JPM_BTN' => [
				'ID' => 49,
				'DISPLAY' => 'JPM_BTN'
			],
			'JPM_PEJ_PM' => [
				'ID' => 50,
				'DISPLAY' => 'JPM_PEJ PM'
			],
			'JPM_PEJ_SERANTA_FELDA' => [
				'ID' => 51,
				'DISPLAY' => 'JPM_PEJ SERANTA FELDA'
			],
			'JPM_PEJKPKK' => [
				'ID' => 52,
				'DISPLAY' => 'JPM_PEJKPKK'
			],
			'JPM_PEJPENASIHAT_SAINS' => [
				'ID' => 53,
				'DISPLAY' => 'JPM_PEJPENASIHAT SAINS'
			],
			'JPM_PEMANDU' => [
				'ID' => 54,
				'DISPLAY' => 'JPM_PEMANDU'
			],
			'JPM_PERMATA' => [
				'ID' => 55,
				'DISPLAY' => 'JPM_PERMATA'
			],
			'JPM_UKSF' => [
				'ID' => 56,
				'DISPLAY' => 'JPM_UKSF'
			],
			'JPM_UNITINOVASI_KHAS' => [
				'ID' => 57,
				'DISPLAY' => 'JPM_UNITINOVASI KHAS'
			],
			'JUPEM_GEODASI' => [
				'ID' => 58,
				'DISPLAY' => 'JUPEM GEODASI'
			],
			'JUPEM_KADUSTER' => [
				'ID' => 59,
				'DISPLAY' => 'JUPEM KADUSTER'
			],
			'KASTAM_IPVPN' => [
				'ID' => 60,
				'DISPLAY' => 'KASTAM IPVPN'
			],
			'KASTAM_PRISKA' => [
				'ID' => 61,
				'DISPLAY' => 'KASTAM PRISKA'
			],
			'KEDAH' => [
				'ID' => 62,
				'DISPLAY' => 'KEDAH'
			],
			'KELANTAN' => [
				'ID' => 63,
				'DISPLAY' => 'KELANTAN'
			],
			'KEMENTAH' => [
				'ID' => 64,
				'DISPLAY' => 'KEMENTAH'
			],
			'KKR_HIGHWAY_PLANNING' => [
				'ID' => 65,
				'DISPLAY' => 'KKR HIGHWAY PLANNING'
			],
			'KPDNKK_TM' => [
				'ID' => 66,
				'DISPLAY' => 'KPDNKK TM'
			],
			'KUALA_LUMPUR' => [
				'ID' => 67,
				'DISPLAY' => 'KUALA LUMPUR'
			],
			'LOGISTIC' => [
				'ID' => 68,
				'DISPLAY' => 'LOGISTIC'
			],
			'M2M' => [
				'ID' => 69,
				'DISPLAY' => 'M2M'
			],
			'MARKAS_MEDAN' => [
				'ID' => 70,
				'DISPLAY' => 'MARKAS MEDAN'
			],
			'MARKETING' => [
				'ID' => 71,
				'DISPLAY' => 'MARKETING'
			],
			'MAYBANK_ETIQA' => [
				'ID' => 72,
				'DISPLAY' => 'MAYBANK ETIQA'
			],
			'MELAKA' => [
				'ID' => 73,
				'DISPLAY' => 'MELAKA'
			],
			'MINDEF_CIVILLIAN' => [
				'ID' => 74,
				'DISPLAY' => 'MINDEF CIVILLIAN'
			],
			'MINDEF_KOMLEK' => [
				'ID' => 75,
				'DISPLAY' => 'MINDEF KOMLEK'
			],
			'MINDEF_PSTD' => [
				'ID' => 76,
				'DISPLAY' => 'MINDEF PSTD'
			],
			'MINDEF_RISIK' => [
				'ID' => 77,
				'DISPLAY' => 'MINDEF RISIK'
			],
			'MINDEF_SATELLITE' => [
				'ID' => 78,
				'DISPLAY' => 'MINDEF SATELLITE'
			],
			'MINDEF_SEMBOYAN' => [
				'ID' => 79,
				'DISPLAY' => 'MINDEF SEMBOYAN'
			],
			'MOA_PADI_BERAS' => [
				'ID' => 80,
				'DISPLAY' => 'MOA PADI BERAS'
			],
			'NEGERI_SEMBILAN' => [
				'ID' => 81,
				'DISPLAY' => 'NEGERI SEMBILAN'
			],
			'NETWORK_1' => [
				'ID' => 82,
				'DISPLAY' => 'Network 1'
			],
			'NETWORK_2' => [
				'ID' => 83,
				'DISPLAY' => 'Network 2'
			],
			'NETWORK_3' => [
				'ID' => 84,
				'DISPLAY' => 'Network 3'
			],
			'NETWORK_CENTRAL_TEST_SIM' => [
				'ID' => 85,
				'DISPLAY' => 'Network Central Test Sim'
			],
			'NETWORK_NEW_TECH' => [
				'ID' => 86,
				'DISPLAY' => 'NETWORK NEW TECH'
			],
			'NEWORK_QUALITY_ASSURANCE' => [
				'ID' => 87,
				'DISPLAY' => 'NEWORK QUALITY ASSURANCE'
			],
			'NMS_TEST_SIM' => [
				'ID' => 88,
				'DISPLAY' => 'NMS Test Sim'
			],
			'NOT_DEFINED' => [
				'ID' => 89,
				'DISPLAY' => 'Not defined'
			],
			'OTHERS' => [
				'ID' => 90,
				'DISPLAY' => 'OTHERS'
			],
			'PAHANG' => [
				'ID' => 91,
				'DISPLAY' => 'PAHANG'
			],
			'PAYPHONE' => [
				'ID' => 92,
				'DISPLAY' => 'PAYPHONE'
			],
			'PENYELIDIKAN' => [
				'ID' => 93,
				'DISPLAY' => 'PENYELIDIKAN'
			],
			'PERAK' => [
				'ID' => 94,
				'DISPLAY' => 'PERAK'
			],
			'PERLESENAN_AND_KUATKUASA' => [
				'ID' => 95,
				'DISPLAY' => 'PERLESENAN & KUATKUASA'
			],
			'PERLIS' => [
				'ID' => 96,
				'DISPLAY' => 'PERLIS'
			],
			'POS_MALAYSIA' => [
				'ID' => 97,
				'DISPLAY' => 'POS MALAYSIA'
			],
			'POSLAJU' => [
				'ID' => 98,
				'DISPLAY' => 'POSLAJU'
			],
			'PPUKM' => [
				'ID' => 99,
				'DISPLAY' => 'PPUKM'
			],
			'PPUM' => [
				'ID' => 100,
				'DISPLAY' => 'PPUM'
			],
			'PULAU_PINANG' => [
				'ID' => 101,
				'DISPLAY' => 'PULAU PINANG'
			],
			'PUTRAJAYA' => [
				'ID' => 102,
				'DISPLAY' => 'PUTRAJAYA'
			],
			'RECOVERY' => [
				'ID' => 103,
				'DISPLAY' => 'RECOVERY'
			],
			'RHB_EASY' => [
				'ID' => 104,
				'DISPLAY' => 'RHB_EASY'
			],
			'RHB_KIOSK' => [
				'ID' => 105,
				'DISPLAY' => 'RHB_KIOSK'
			],
			'RHB_LRT' => [
				'ID' => 106,
				'DISPLAY' => 'RHB_LRT'
			],
			'RHB_TESCO' => [
				'ID' => 107,
				'DISPLAY' => 'RHB_TESCO'
			],
			'ROAMING_SIGOS' => [
				'ID' => 108,
				'DISPLAY' => 'Roaming SIGOS'
			],
			'SABAH' => [
				'ID' => 109,
				'DISPLAY' => 'SABAH'
			],
			'SAJ_LOGGER' => [
				'ID' => 110,
				'DISPLAY' => 'SAJ LOGGER'
			],
			'SARAWAK' => [
				'ID' => 111,
				'DISPLAY' => 'SARAWAK'
			],
			'SECURIFORCE' => [
				'ID' => 112,
				'DISPLAY' => 'SECURIFORCE'
			],
			'SELANGOR' => [
				'ID' => 113,
				'DISPLAY' => 'SELANGOR'
			],
			'SHIPPING_OFFSHORE' => [
				'ID' => 114,
				'DISPLAY' => 'SHIPPING OFFSHORE'
			],
			'SHIPPING_SHORE' => [
				'ID' => 115,
				'DISPLAY' => 'SHIPPING SHORE'
			],
			'SU_MAJLIS' => [
				'ID' => 116,
				'DISPLAY' => 'SU MAJLIS'
			],
			'SYABAS_DAMINI' => [
				'ID' => 117,
				'DISPLAY' => 'SYABAS DAMINI'
			],
			'TERENGGANU' => [
				'ID' => 118,
				'DISPLAY' => 'TERENGGANU'
			],
			'TNB_ALOR_SETAR' => [
				'ID' => 119,
				'DISPLAY' => 'TNB-ALOR SETAR'
			],
			'TNB_CARELINE' => [
				'ID' => 121,
				'DISPLAY' => 'TNB-CARELINE'
			],
			'TNB_DISTRIBUTION_KEPONG' => [
				'ID' => 122,
				'DISPLAY' => 'TNB-DISTRIBUTION KEPONG'
			],
			'TNB_EDAS' => [
				'ID' => 123,
				'DISPLAY' => 'TNB-EDAS'
			],
			'TNB_EEM_SMS_REMINDER' => [
				'ID' => 124,
				'DISPLAY' => 'TNB-EEM SMS REMINDER'
			],
			'TNB_ICT' => [
				'ID' => 125,
				'DISPLAY' => 'TNB-ICT'
			],
			'TNB_JALAN_BANGSAR' => [
				'ID' => 126,
				'DISPLAY' => 'TNB-JALAN BANGSAR'
			],
			'TNB_KELANG' => [
				'ID' => 127,
				'DISPLAY' => 'TNB-KELANG'
			],
			'TNB_MFFA' => [
				'ID' => 128,
				'DISPLAY' => 'TNB MFFA'
			],
			'TNB_NS' => [
				'ID' => 129,
				'DISPLAY' => 'TNB-NS'
			],
			'TNB_PAKA' => [
				'ID' => 130,
				'DISPLAY' => 'TNB-PAKA'
			],
			'TNB_PASIR_GUDANG' => [
				'ID' => 131,
				'DISPLAY' => 'TNB-PASIR GUDANG'
			],
			'TNB_PD' => [
				'ID' => 132,
				'DISPLAY' => 'TNB-PD'
			],
			'TNB_PQMS' => [
				'ID' => 133,
				'DISPLAY' => 'TNB PQMS'
			],
			'TNB_REMACO' => [
				'ID' => 134,
				'DISPLAY' => 'TNB-REMACO'
			],
			'TNB_RMR' => [
				'ID' => 135,
				'DISPLAY' => 'TNB RMR'
			],
			'TNB_SCADA' => [
				'ID' => 136,
				'DISPLAY' => 'TNB SCADA'
			],
			'TNB_SMART_METER' => [
				'ID' => 137,
				'DISPLAY' => 'TNB-SMART METER'
			],
			'TNB_TAPAH' => [
				'ID' => 138,
				'DISPLAY' => 'TNB-TAPAH'
			],
			'TNB_YAYASAN' => [
				'ID' => 139,
				'DISPLAY' => 'TNB-YAYASAN'
			],
			'TOP_MGMT' => [
				'ID' => 140,
				'DISPLAY' => 'TOP MGMT'
			],
			'TRUCKING' => [
				'ID' => 141,
				'DISPLAY' => 'TRUCKING'
			],
			'TSS_TEST_SIM' => [
				'ID' => 142,
				'DISPLAY' => 'TSS Test Sim'
			],
			'UMCCED' => [
				'ID' => 143,
				'DISPLAY' => 'UMCCED'
			],
			'UPL' => [
				'ID' => 144,
				'DISPLAY' => 'UPL'
			],
			'UTM_CICT' => [
				'ID' => 145,
				'DISPLAY' => 'UTM CICT'
			],
			'UTM_FCHE' => [
				'ID' => 146,
				'DISPLAY' => 'UTM FCHE'
			],
			'UTM_HEPA' => [
				'ID' => 147,
				'DISPLAY' => 'UTM HEPA'
			],
			'UTM_PEJ_HARTA_BINA' => [
				'ID' => 148,
				'DISPLAY' => 'UTM PEJ HARTA BINA'
			],
			'UTM_REGISTER_OFF' => [
				'ID' => 149,
				'DISPLAY' => 'UTM REGISTER OFF'
			],
			'UTM_SPACE' => [
				'ID' => 150,
				'DISPLAY' => 'UTM SPACE'
			],
			'VOICE' => [
				'ID' => 151,
				'DISPLAY' => 'VOICE'
			],
			'YAYASAN' => [
				'ID' => 152,
				'DISPLAY' => 'YAYASAN'
			]
		],
		'Region' => [
			'HQ' => [
				'ID' => 0,
				'DISPLAY' => 'HQ'
			],
			'NORTHERN' => [
				'ID' => 3,
				'DISPLAY' => 'NORTHERN'
			],
			'SOUTHERN' => [
				'ID' => 4,
				'DISPLAY' => 'SOUTHERN'
			],
			'EASTERN' => [
				'ID' => 5,
				'DISPLAY' => 'EASTERN'
			],
			'SABAH' => [
				'ID' => 6,
				'DISPLAY' => 'SABAH'
			],
			'SARAWAK' => [
				'ID' => 7,
				'DISPLAY' => 'SARAWAK'
			],
			'CENTRAL' => [
				'ID' => 8,
				'DISPLAY' => 'CENTRAL'
			]
		],
		'PaymentType' => [
			'CENTRAL' => [
				'ID' => 1,
				'DISPLAY' => 'Central'
			],
			'REGIONAL' => [
				'ID' => 2,
				'DISPLAY' => 'Regional'
			]
		],
		'Language' => [
			'ENGLISH' => [
				'ID' => 1,
				'DISPLAY' => 'English'
			],
			'MALAY' => [
				'ID' => 2,
				'DISPLAY' => 'Bahasa Malaysia'
			]
		],
		'Frequency' => [
			'MONTH_END' => [
				'ID' => 1,
				'DISPLAY' => 'Month End'
			],
			'FORTNIGHT' => [
				'ID' => 2,
				'DISPLAY' => 'Fortnightly'
			],
			'BOTH' => [
				'ID' => 3,
				'DISPLAY' => 'Both'
			]
		]
	];
	public const NOD = [
		'STATUS' => [
			'ACTIVE' => [
				'ID' => 1,
				'DISPLAY' => 'Active'
			],
			'INACTIVE' => [
				'ID' => 2,
				'DISPLAY' => 'Inactive'
			]
		]
	];
	public const Subscriber = [
		'Status' => [
			'IDLE' => [
				'ID' => 1,
				'DISPLAY' => 'Idle'
			],
			'ACTIVE' => [
				'ID' => 2,
				'DISPLAY' => 'Active'
			],
			'CALLBARRING' => [
				'ID' => 3,
				'DISPLAY' => 'Call Barring'
			],
			'SUSPEND' => [
				'ID' => 4,
				'DISPLAY' => 'Suspend'
			],
			'TEST' => [
				'ID' => 6,
				'DISPLAY' => 'Test'
			],
			'STORAGE' => [
				'ID' => 7,
				'DISPLAY' => 'Storage'
			],
			'PREDEACTIVATION' => [
				'ID' => 8,
				'DISPLAY' => 'Pre-deactivation'
			],
			'DEACTIVATION' => [
				'ID' => 9,
				'DISPLAY' => 'Deactivation'
			]
		]
	];
	public const Customer = [
		'IDType' => [
			'NEW_NRIC' => [
				'ID' => 1,
				'DISPLAY' => 'New NRIC'
			],
			'PASSPORT' => [
				'ID' => 2,
				'DISPLAY' => 'Passport'
			],
			'BRN' => [
				'ID' => 4,
				'DISPLAY' => 'BRN'
			],
			'OLD_NRIC' => [
				'ID' => 5,
				'DISPLAY' => 'Old NRIC'
			],
			'POLICE' => [
				'ID' => 6,
				'DISPLAY' => 'Police'
			],
			'MILITARY' => [
				'ID' => 7,
				'DISPLAY' => 'Military'
			],
			'MYPR' => [
				'ID' => 15,
				'DISPLAY' => 'MyPR'
			],
			'MYKAS' => [
				'ID' => 16,
				'DISPLAY' => 'MyKAS'
			],
			'IKAD' => [
				'ID' => 17,
				'DISPLAY' => 'IKAD'
			],
			'IMM13_P' => [
				'ID' => 18,
				'DISPLAY' => 'IMM13/IMM13P'
			],
			'WORK_PERMIT' => [
				'ID' => 19,
				'DISPLAY' => 'Work Permit'
			],
			'UNKNOWN' => [
				'ID' => 99,
				'DISPLAY' => 'Unknown type'
			]
		]
	];
	public const Contact = [
		'Type' => [
			'MOBILE_PHONE' => [
				'ID' => 1,
				'DISPLAY' => 'Mobile Phone'
			],
			'OFFICE_PHONE' => [
				'ID' => 2,
				'DISPLAY' => 'Office Phone'
			],
			'HOME_PHONE' => [
				'ID' => 3,
				'DISPLAY' => 'Home Phone'
			],
			'ALTERNATIVE_CONTACT' => [
				'ID' => 4,
				'DISPLAY' => 'Alternative Contact'
			],
			'FAX' => [
				'ID' => 8,
				'DISPLAY' => 'Fax'
			],
			'EMAIL' => [
				'ID' => 9,
				'DISPLAY' => 'E-mail'
			]
		],
		'Status' => [
			'CURRENT' => [
				'ID' => 1,
				'DISPLAY' => 'Current'
			],
			'NA' => [
				'ID' => 0,
				'DISPLAY' => 'Not Applicable'
			]
		]
	];
	public const CreditScore = [
		'Settings' => [
			'LOS1' => [
				'ID' => 1,
				'PARAMETER' => 'Length of Stay',
				'DISPLAY' => '<= 180 days'
			],
			'LOS2' => [
				'ID' => 2,
				'PARAMETER' => 'Length of Stay',
				'DISPLAY' => '> 180 <= 360 days'
			],
			'LOS3' => [
				'ID' => 3,
				'PARAMETER' => 'Length of Stay',
				'DISPLAY' => '> 360 <= 720 days'
			],
			'LOS4' => [
				'ID' => 4,
				'PARAMETER' => 'Length of Stay',
				'DISPLAY' => '> 720 <= 1080 days'
			],
			'LOS5' => [
				'ID' => 5,
				'PARAMETER' => 'Length of Stay',
				'DISPLAY' => '> 1080 days'
			],
			'IOS1' => [
				'ID' => 6,
				'PARAMETER' => 'Invoice Overdue Status',
				'DISPLAY' => 'Current'
			],
			'IOS2' => [
				'ID' => 7,
				'PARAMETER' => 'Invoice Overdue Status',
				'DISPLAY' => 'Aging 30'
			],
			'IOS3' => [
				'ID' => 8,
				'PARAMETER' => 'Invoice Overdue Status',
				'DISPLAY' => 'Aging 60'
			],
			'IOS4' => [
				'ID' => 9,
				'PARAMETER' => 'Invoice Overdue Status',
				'DISPLAY' => 'Aging 90'
			],
			'IOS5' => [
				'ID' => 10,
				'PARAMETER' => 'Invoice Overdue Status',
				'DISPLAY' => 'Aging 120'
			],
			'IOS6' => [
				'ID' => 11,
				'PARAMETER' => 'Invoice Overdue Status',
				'DISPLAY' => 'Over 120'
			],
			'PT1' => [
				'ID' => 12,
				'PARAMETER' => 'Payment Trend',
				'DISPLAY' => '1 payments before due'
			],
			'PT2' => [
				'ID' => 13,
				'PARAMETER' => 'Payment Trend',
				'DISPLAY' => '2 payments before due'
			],
			'PT3' => [
				'ID' => 14,
				'PARAMETER' => 'Payment Trend',
				'DISPLAY' => '3 payments before due'
			],
			'PT4' => [
				'ID' => 15,
				'PARAMETER' => 'Payment Trend',
				'DISPLAY' => '4 payments before due'
			],
			'PT5' => [
				'ID' => 16,
				'PARAMETER' => 'Payment Trend',
				'DISPLAY' => '5 payments before due'
			],
			'PT6' => [
				'ID' => 17,
				'PARAMETER' => 'Payment Trend',
				'DISPLAY' => '6 payments before due'
			],
			'ARPU1' => [
				'ID' => 18,
				'PARAMETER' => 'ARPU',
				'DISPLAY' => '> 300'
			],
			'ARPU2' => [
				'ID' => 19,
				'PARAMETER' => 'ARPU',
				'DISPLAY' => '> 150 <= 300'
			],
			'ARPU3' => [
				'ID' => 20,
				'PARAMETER' => 'ARPU',
				'DISPLAY' => '<= 150'
			]
		]
	];
	public const Credit = [
		'Rating' => [
			'LOS1' => [
				'ID' => 1,
				'CATEGORY' => 'Length of Stay',
				'DISPLAY' => '<= 180 days'
			],
			'LOS2' => [
				'ID' => 2,
				'CATEGORY' => 'Length of Stay',
				'DISPLAY' => '> 180 <= 360 days'
			],
			'LOS3' => [
				'ID' => 3,
				'CATEGORY' => 'Length of Stay',
				'DISPLAY' => '> 360 <= 720 days'
			],
			'LOS4' => [
				'ID' => 4,
				'CATEGORY' => 'Length of Stay',
				'DISPLAY' => '> 720 <= 1080 days'
			],
			'LOS5' => [
				'ID' => 5,
				'CATEGORY' => 'Length of Stay',
				'DISPLAY' => '> 1080 days'
			],
			'IOS1' => [
				'ID' => 6,
				'CATEGORY' => 'Invoice Overdue Status',
				'DISPLAY' => 'current'
			],
			'IOS2' => [
				'ID' => 7,
				'CATEGORY' => 'Invoice Overdue Status',
				'DISPLAY' => 'aging30'
			],
			'IOS3' => [
				'ID' => 8,
				'CATEGORY' => 'Invoice Overdue Status',
				'DISPLAY' => 'aging60'
			],
			'IOS4' => [
				'ID' => 9,
				'CATEGORY' => 'Invoice Overdue Status',
				'DISPLAY' => 'aging90'
			],
			'IOS5' => [
				'ID' => 10,
				'CATEGORY' => 'Invoice Overdue Status',
				'DISPLAY' => 'aging120'
			],
			'IOS6' => [
				'ID' => 11,
				'CATEGORY' => 'Invoice Overdue Status',
				'DISPLAY' => 'over120'
			],
			'PT1' => [
				'ID' => 12,
				'CATEGORY' => 'Payment Trend',
				'DISPLAY' => '1 payment before due'
			],
			'PT2' => [
				'ID' => 13,
				'CATEGORY' => 'Payment Trend',
				'DISPLAY' => '2 payments before due'
			],
			'PT3' => [
				'ID' => 14,
				'CATEGORY' => 'Payment Trend',
				'DISPLAY' => '3 payments before due'
			],
			'PT4' => [
				'ID' => 15,
				'CATEGORY' => 'Payment Trend',
				'DISPLAY' => '4 payments before due'
			],
			'PT5' => [
				'ID' => 16,
				'CATEGORY' => 'Payment Trend',
				'DISPLAY' => '5 payments before due'
			],
			'PT6' => [
				'ID' => 17,
				'CATEGORY' => 'Payment Trend',
				'DISPLAY' => '6 payments before due'
			],
			'ARPU1' => [
				'ID' => 18,
				'CATEGORY' => 'ARPU',
				'DISPLAY' => '<= 150'
			],
			'ARPU2' => [
				'ID' => 19,
				'CATEGORY' => 'ARPU',
				'DISPLAY' => '> 150 <= 300'
			],
			'ARPU3' => [
				'ID' => 20,
				'CATEGORY' => 'ARPU',
				'DISPLAY' => '> 300'
			]
		]
	];
	public const CallCenter = [
		'CallResult' => [
			'ABANDONED' => [
				'ID' => 21,
				'NAME' => 'Abandoned',
				'DESCRIPTION' => 'Call dropped by the customer while waiting in queue or on routing point.'
			],
			'AGENT_CB_ERR' => [
				'ID' => 47,
				'NAME' => 'Agent callback error',
				'DESCRIPTION' => 'OCS generates this call result when a call record is rescheduled according to a “personal callback” request from the desktop application. When the scheduled time arrives OCS either cannot find the designated agent to receive the callback or the connection to Stat Server has been lost.'
			],
			'ALL_TRUNK_BUSY' => [
				'ID' => 10,
				'NAME' => 'All Trunks Busy',
				'DESCRIPTION' => 'No trunk is currently available to place the call.'
			],
			'ANSWER' => [
				'ID' => 33,
				'NAME' => 'Answer',
				'DESCRIPTION' => 'Customer was reached at the dialed phone number.'
			],
			'ANSWER_MACHINE' => [
				'ID' => 9,
				'NAME' => 'Answering Machine Detected',
				'DESCRIPTION' => 'Answering machine was detected at the dialed phone number.'
			],
			'BUSY' => [
				'ID' => 6,
				'NAME' => 'Busy',
				'DESCRIPTION' => 'Dialed phone number was busy.'
			],
			'CALL_DROP' => [
				'ID' => 42,
				'NAME' => 'Call Drop Error',
				'DESCRIPTION' => 'Error occurred while dropping the call.'
			],
			'CANCEL_RECORD' => [
				'ID' => 52,
				'NAME' => 'Cancel Record',
				'DESCRIPTION' => 'Record has been canceled.'
			],
			'DIAL_ERR' => [
				'ID' => 41,
				'NAME' => 'Dial Error',
				'DESCRIPTION' => 'Hardware error from a Dialogic board or from a call progress detection (CPD) board on the switch.'
			],
			'DO_NOT_CALL' => [
				'ID' => 51,
				'NAME' => 'Do Not Call',
				'DESCRIPTION' => 'Record has been marked as Do Not Call.'
			],
			'DROPPED' => [
				'ID' => 26,
				'NAME' => 'Dropped',
				'DESCRIPTION' => 'Call was dropped by the dialer after being dialed. Call is dropped if the following timers expire #call_wait_in_queue_timeout #call_wait_original_establish_timeout'
			],
			'DROPPED_NO_ANS' => [
				'ID' => 27,
				'NAME' => 'Dropped on No Answer',
				'DESCRIPTION' => 'Call has been dropped or released from an established three-way call before being answered.'
			],
			'FAX' => [
				'ID' => 17,
				'NAME' => 'Fax Detected',
				'DESCRIPTION' => 'Fax machine was detected at the dialed phone number.'
			],
			'FORWARDED' => [
				'ID' => 23,
				'NAME' => 'Forwarded',
				'DESCRIPTION' => 'Reserved for future use.'
			],
			'GENERAL_ERR' => [
				'ID' => 3,
				'NAME' => 'General Error',
				'DESCRIPTION' => 'General error occurs when a call is not completed possibly caused by an invalid phone number in the record or a wrong number according to the switch'
			],
			'GROUP_CB_ERR' => [
				'ID' => 48,
				'NAME' => 'Group CallBack Error',
				'DESCRIPTION' => 'Generated by OCS internally when a call record is rescheduled according to a ‘Campaign Callback’ request from the desktop application however OCS cannot find an available agent to receive the callback record.'
			],
			'NO_ANS' => [
				'ID' => 7,
				'NAME' => 'No Answer',
				'DESCRIPTION' => 'Ring without answer at destination.'
			],
			'NO_DIAL_TONE' => [
				'ID' => 35,
				'NAME' => 'No Dial Tone',
				'DESCRIPTION' => 'Absence of dial tone based on an error returned by the Dialogic board or the call progress detection board on the switch.'
			],
			'NO_PORT_AVAIL' => [
				'ID' => 44,
				'NAME' => 'No Port Available',
				'DESCRIPTION' => 'No port is available to place the call.'
			],
			'NO_PROGRESS' => [
				'ID' => 36,
				'NAME' => 'No Progress',
				'DESCRIPTION' => 'Reserved for instances in which the call progress detection either did not start or has been terminated due to a Dialogic hardware or CPD Server configuration error.'
			],
			'NO_RINGBACK_TONE' => [
				'ID' => 37,
				'NAME' => 'No RingBack Tone',
				'DESCRIPTION' => 'There is no ringback tone on the called line.'
			],
			'NU_TONE' => [
				'ID' => 34,
				'NAME' => 'NU Tone',
				'DESCRIPTION' => 'A special Public Switched Telephone Network (PSTN) code valid only in Europe.'
			],
			'OK' => [
				'ID' => 0,
				'NAME' => 'OK',
				'DESCRIPTION' => 'Call result is unset. That is the call record has not been dialed.'
			],
			'PAGER' => [
				'ID' => 39,
				'NAME' => 'Pager Detected',
				'DESCRIPTION' => 'Pager was reached at the dialed phone number.'
			],
			'PICKEDUP' => [
				'ID' => 25,
				'NAME' => 'Pickedup',
				'DESCRIPTION' => 'Reserved for future use.'
			],
			'REMOTE_RELEASE' => [
				'ID' => 5,
				'NAME' => 'RemoteRelease',
				'DESCRIPTION' => 'Call was released in response to an error on the switch or no contact with called party.'
			],
			'SILENCE' => [
				'ID' => 32,
				'NAME' => 'Silence',
				'DESCRIPTION' => 'Call was dialed. However there is no call progress indication.'
			],
			'SIT' => [
				'ID' => 8,
				'NAME' => 'SIT Detected',
				'DESCRIPTION' => 'Any type of network tone.'
			],
			'SIT_IC' => [
				'ID' => 13,
				'NAME' => 'SIT IC (Intercept)',
				'DESCRIPTION' => 'Applies only if the network supports this specific SIT tone.'
			],
			'SIT_INVALID_NUM' => [
				'ID' => 11,
				'NAME' => 'SIT Invalid Num',
				'DESCRIPTION' => 'Applies only if the network supports this specific SIT tone.'
			],
			'SIT_NIC' => [
				'ID' => 15,
				'NAME' => 'SIT NC (No Circuit)',
				'DESCRIPTION' => 'Applies only if the network supports this specific SIT tone.'
			],
			'SIT_RO' => [
				'ID' => 16,
				'NAME' => 'SIT RO (Reorder)',
				'DESCRIPTION' => 'Applies only if the network supports this specific SIT tone.'
			],
			'SIT_UNK_STATE' => [
				'ID' => 14,
				'NAME' => 'SIT Unknown Call State',
				'DESCRIPTION' => 'Applies only if the network supports this specific SIT tone.'
			],
			'SIT_VC' => [
				'ID' => 12,
				'NAME' => 'SIT VC (Vacant Code)',
				'DESCRIPTION' => 'Applies only if the network supports this specific SIT tone.'
			],
			'STALE' => [
				'ID' => 46,
				'NAME' => 'Stale',
				'DESCRIPTION' => 'Call result is marked as Stale in the following scenario #The following timer has expired #stale_clean_timeout #OCS marks the call result as Stale if an outbound call was transferred from >> a queue to a DN which is either not registered for OCS or does not have a logged in agent.'
			],
			'SWITCH_ERR' => [
				'ID' => 43,
				'NAME' => 'Switch Error',
				'DESCRIPTION' => 'No dial tone received.'
			],
			'SYSTEM_ERR' => [
				'ID' => 4,
				'NAME' => 'System Error',
				'DESCRIPTION' => 'Dialing software error from the Dialogic driver or call progress detection (CPD) from the switch.'
			],
			'TRANSFER_ERR' => [
				'ID' => 45,
				'NAME' => 'Transfer Error',
				'DESCRIPTION' => 'Dialer has a problem transferring calls based on call action.'
			],
			'UNK_CALL_RES' => [
				'ID' => 28,
				'NAME' => 'Unknown Call Result',
				'DESCRIPTION' => 'Default. All records should be set to this call result before starting a campaign/campaign group.'
			],
			'WRONG_NUM' => [
				'ID' => 53,
				'NAME' => 'Wrong Number',
				'DESCRIPTION' => 'Intended person cannot be reached at this number. This call result is sent by the desktop application and is not detected by the dialer.'
			],
			'WRONG_PARTY' => [
				'ID' => 40,
				'NAME' => 'Wrong Party',
				'DESCRIPTION' => 'Call is answered but by a wrong party. This call result is sent by the desktop application and not detected by the dialer.'
			]
		]
	];
	public const User = [
		'Group' => [
			'SYSTEM1' => [
				'ID' => 1,
				'IGA' => 0,
				'NAME' => 'System1',
				'DESCRIPTION' => 'System'
			],
			'SYSADMIN1' => [
				'ID' => 2,
				'IGA' => 1,
				'NAME' => 'SystemAdmin1',
				'DESCRIPTION' => 'System Administrator 1'
			],
			'SYSADMIN2' => [
				'ID' => 3,
				'IGA' => 1,
				'NAME' => 'SystemAdmin2',
				'DESCRIPTION' => 'System Administrator 2'
			],
			'COLLADMIN1' => [
				'ID' => 4,
				'IGA' => 1,
				'NAME' => 'CollectionAdmin1',
				'DESCRIPTION' => 'Collection Administrator 1'
			],
			'COLLADMIN2' => [
				'ID' => 5,
				'IGA' => 1,
				'NAME' => 'CollectionAdmin2',
				'DESCRIPTION' => 'Collection Administrator 2'
			],
			'COLL' => [
				'ID' => 6,
				'IGA' => 1,
				'NAME' => 'Collection',
				'DESCRIPTION' => 'Collection Agents'
			],
			'ENT1' => [
				'ID' => 7,
				'IGA' => 1,
				'NAME' => 'Enterprise1',
				'DESCRIPTION' => 'Enterprise Account 1'
			],
			'ENT2' => [
				'ID' => 8,
				'IGA' => 1,
				'NAME' => 'Enterprise2',
				'DESCRIPTION' => 'Enterprise Account 2'
			],
			'FIN' => [
				'ID' => 9,
				'IGA' => 1,
				'NAME' => 'FinanceAdmin',
				'DESCRIPTION' => 'Finance Administrator'
			],
			'DCAADMIN' => [
				'ID' => 10,
				'IGA' => 1,
				'NAME' => 'DCAAdmin',
				'DESCRIPTION' => 'DCA Administrator'
			],
			'FRAUD' => [
				'ID' => 11,
				'IGA' => 1,
				'NAME' => 'FraudTeam',
				'DESCRIPTION' => 'Fraud Team'
			],
			'STAFF' => [
				'ID' => 12,
				'IGA' => 1,
				'NAME' => 'Staff',
				'DESCRIPTION' => 'Staff'
			],
			'DCA' => [
				'ID' => 13,
				'IGA' => 1,
				'NAME' => 'DCA',
				'DESCRIPTION' => 'DCA'
			],
			'SYSINTERNAL' => [
				'ID' => 14,
				'IGA' => 0,
				'NAME' => 'SystemInternal',
				'DESCRIPTION' => 'System for internal'
			],
			'USERTERM' => [
				'ID' => 14,
				'IGA' => 0,
				'NAME' => 'UserTerminated',
				'DESCRIPTION' => 'User Terminiated'
			],
			'WEBSERV' => [
				'ID' => 90,
				'IGA' => 0,
				'NAME' => 'WebService',
				'DESCRIPTION' => 'For Web Service use do not change'
			],
			'IGA' => [
				'ID' => 91,
				'IGA' => 1,
				'NAME' => 'IGA',
				'DESCRIPTION' => 'For IGA user account integration do not change'
			]
		]
	];
}
?>
