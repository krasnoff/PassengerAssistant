import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { RouteList } from './route-list';


const meta = {
    component: RouteList,
    decorators: [
        (Story) => (
            <View style={{
                flex: 1,
                alignItems: 'center',
                alignSelf: 'center',
                paddingTop: 10,
                width: '100%',
                backgroundColor: '#F0F0F3',
                paddingLeft: 10,
                paddingRight: 10,
            }}>
                <Story />
            </View>
        ),
    ],
} satisfies Meta<typeof RouteList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        "routes": [
            {
                "legs": [
                    {
                        "steps": [
                            {},
                            {},
                            {},
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "34 St-Herald Sq",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.749718,
                                                    "longitude": -73.987822999999992
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:25:30Z",
                                        "departureStop": {
                                            "name": "63 Dr-Rego Park",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.729847,
                                                    "longitude": -73.861603
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T07:57:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:25 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "3:57 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Coney Island-Stillwell Av",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "F Train (6 Av Local)",
                                        "uri": "https://new.mta.info/document/10366",
                                        "color": "#f25e18",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/F.png",
                                        "nameShort": "F Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 17
                                }
                            },
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "125 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.811108,
                                                    "longitude": -73.952347
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:44:00Z",
                                        "departureStop": {
                                            "name": "34 St-Herald Sq",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.749718,
                                                    "longitude": -73.987822999999992
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:30:00Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:44 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:30 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Norwood - 205 St",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "D Train (6 Av Express)",
                                        "uri": "https://new.mta.info/document/9486",
                                        "color": "#f25e18",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/D.png",
                                        "nameShort": "D Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 6
                                }
                            },
                            {},
                            {},
                            {},
                            {},
                            {},
                            {},
                            {},
                            {}
                        ]
                    }
                ],
                "distanceMeters": 22462,
                "duration": "3582s",
                "travelAdvisory": {
                    "transitFare": {
                        "currencyCode": "USD",
                        "units": "2",
                        "nanos": 900000000
                    }
                },
                "localizedValues": {
                    "distance": {
                        "text": "14.0 mi"
                    },
                    "duration": {
                        "text": "1 hour 0 mins"
                    },
                    "staticDuration": {
                        "text": "1 hour 0 mins"
                    },
                    "transitFare": {
                        "text": "$2.90"
                    }
                }
            },
            {
                "legs": [
                    {
                        "steps": [
                            {},
                            {},
                            {},
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "Lexington Av/53 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.757553,
                                                    "longitude": -73.969055
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:09:00Z",
                                        "departureStop": {
                                            "name": "63 Dr-Rego Park",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.729847,
                                                    "longitude": -73.861603
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T07:47:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:09 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "3:47 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "World Trade Center",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "E Train (8 Av Local)",
                                        "uri": "https://new.mta.info/document/9476",
                                        "color": "#0039a6",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/E.png",
                                        "nameShort": "E Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 13
                                }
                            },
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "Malcolm X Blvd/W 129 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.810635,
                                                    "longitude": -73.943221999999992
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:46:59Z",
                                        "departureStop": {
                                            "name": "3 Av & E 53 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.757980599999996,
                                                    "longitude": -73.9690354
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:22:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:46 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:22 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Harlem 147 St Via 3 Ave Via Lenox Ave",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA",
                                                "uri": "https://new.mta.info/"
                                            }
                                        ],
                                        "name": "Harlem - East Village",
                                        "color": "#1d59b3",
                                        "nameShort": "M102",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Bus"
                                            },
                                            "type": "BUS",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/bus2.png"
                                        }
                                    },
                                    "stopCount": 34
                                }
                            },
                            {},
                            {}
                        ]
                    }
                ],
                "distanceMeters": 18846,
                "duration": "4112s",
                "travelAdvisory": {
                    "transitFare": {
                        "currencyCode": "USD",
                        "units": "2",
                        "nanos": 900000000
                    }
                },
                "localizedValues": {
                    "distance": {
                        "text": "11.7 mi"
                    },
                    "duration": {
                        "text": "1 hour 9 mins"
                    },
                    "staticDuration": {
                        "text": "1 hour 9 mins"
                    },
                    "transitFare": {
                        "text": "$2.90"
                    }
                }
            },
            {
                "legs": [
                    {
                        "steps": [
                            {},
                            {},
                            {},
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "42 St-Port Authority Bus Terminal",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.757309,
                                                    "longitude": -73.989738
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:17:30Z",
                                        "departureStop": {
                                            "name": "63 Dr-Rego Park",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.729847,
                                                    "longitude": -73.861603
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T07:47:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:17 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "3:47 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "World Trade Center",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "E Train (8 Av Local)",
                                        "uri": "https://new.mta.info/document/9476",
                                        "color": "#0039a6",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/E.png",
                                        "nameShort": "E Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 17
                                }
                            },
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "125 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.811108,
                                                    "longitude": -73.952347
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:47:30Z",
                                        "departureStop": {
                                            "name": "42 St-Port Authority Bus Terminal",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.757309,
                                                    "longitude": -73.989738
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:32:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:47 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:32 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Inwood-207 St",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "A Train (8 Av Express)",
                                        "uri": "https://new.mta.info/document/9466",
                                        "color": "#0039a6",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/A.png",
                                        "nameShort": "A Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 11
                                }
                            },
                            {},
                            {},
                            {},
                            {},
                            {},
                            {},
                            {},
                            {}
                        ]
                    }
                ],
                "distanceMeters": 21046,
                "duration": "4392s",
                "travelAdvisory": {
                    "transitFare": {
                        "currencyCode": "USD",
                        "units": "2",
                        "nanos": 900000000
                    }
                },
                "localizedValues": {
                    "distance": {
                        "text": "13.1 mi"
                    },
                    "duration": {
                        "text": "1 hour 13 mins"
                    },
                    "staticDuration": {
                        "text": "1 hour 13 mins"
                    },
                    "transitFare": {
                        "text": "$2.90"
                    }
                }
            },
            {
                "legs": [
                    {
                        "steps": [
                            {},
                            {},
                            {},
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "Lexington Av/53 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.757553,
                                                    "longitude": -73.969055
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:29:00Z",
                                        "departureStop": {
                                            "name": "63 Dr-Rego Park",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.729847,
                                                    "longitude": -73.861603
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:07:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:29 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:07 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "World Trade Center",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "E Train (8 Av Local)",
                                        "uri": "https://new.mta.info/document/9476",
                                        "color": "#0039a6",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/E.png",
                                        "nameShort": "E Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 13
                                }
                            },
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "W 125 St/Adam C Powell Blvd",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.809286500000006,
                                                    "longitude": -73.9487831
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T09:00:42Z",
                                        "departureStop": {
                                            "name": "3 Av & E 53 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.757980599999996,
                                                    "longitude": -73.9690354
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:41:05Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "5:00 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:41 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Fort George Via 3 Ave Via Amsterdam Ave",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA",
                                                "uri": "https://new.mta.info/"
                                            }
                                        ],
                                        "name": "East Village - Fort George",
                                        "color": "#1d59b3",
                                        "nameShort": "M101",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Bus"
                                            },
                                            "type": "BUS",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/bus2.png"
                                        }
                                    },
                                    "stopCount": 33
                                }
                            },
                            {},
                            {},
                            {}
                        ]
                    }
                ],
                "distanceMeters": 18847,
                "duration": "3748s",
                "travelAdvisory": {
                    "transitFare": {
                        "currencyCode": "USD",
                        "units": "2",
                        "nanos": 900000000
                    }
                },
                "localizedValues": {
                    "distance": {
                        "text": "11.7 mi"
                    },
                    "duration": {
                        "text": "1 hour 2 mins"
                    },
                    "staticDuration": {
                        "text": "1 hour 2 mins"
                    },
                    "transitFare": {
                        "text": "$2.90"
                    }
                }
            },
            {
                "legs": [
                    {
                        "steps": [
                            {},
                            {},
                            {},
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "Lexington Av/63 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.764415,
                                                    "longitude": -73.96564
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:18:30Z",
                                        "departureStop": {
                                            "name": "63 Dr-Rego Park",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.729847,
                                                    "longitude": -73.861603
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T07:57:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:18 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "3:57 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Coney Island-Stillwell Av",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "F Train (6 Av Local)",
                                        "uri": "https://new.mta.info/document/10366",
                                        "color": "#f25e18",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/F.png",
                                        "nameShort": "F Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 13
                                }
                            },
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "W 125 St/Adam C Powell Blvd",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.809286500000006,
                                                    "longitude": -73.9487831
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T09:00:42Z",
                                        "departureStop": {
                                            "name": "3 Av & E 63 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.764278499999996,
                                                    "longitude": -73.9644161
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:43:06Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "5:00 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:43 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Fort George Via 3 Ave Via Amsterdam Ave",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA",
                                                "uri": "https://new.mta.info/"
                                            }
                                        ],
                                        "name": "East Village - Fort George",
                                        "color": "#1d59b3",
                                        "nameShort": "M101",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Bus"
                                            },
                                            "type": "BUS",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/bus2.png"
                                        }
                                    },
                                    "stopCount": 30
                                }
                            },
                            {},
                            {},
                            {}
                        ]
                    }
                ],
                "distanceMeters": 17631,
                "duration": "4348s",
                "travelAdvisory": {
                    "transitFare": {
                        "currencyCode": "USD",
                        "units": "2",
                        "nanos": 900000000
                    }
                },
                "localizedValues": {
                    "distance": {
                        "text": "11.0 mi"
                    },
                    "duration": {
                        "text": "1 hour 12 mins"
                    },
                    "staticDuration": {
                        "text": "1 hour 12 mins"
                    },
                    "transitFare": {
                        "text": "$2.90"
                    }
                }
            },
            {
                "legs": [
                    {
                        "steps": [
                            {},
                            {},
                            {},
                            {},
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "34 St-Herald Sq",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.749718,
                                                    "longitude": -73.987822999999992
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T08:45:30Z",
                                        "departureStop": {
                                            "name": "63 Dr-Rego Park",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.729847,
                                                    "longitude": -73.861603
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:17:30Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "4:45 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:17 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Coney Island-Stillwell Av",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "F Train (6 Av Local)",
                                        "uri": "https://new.mta.info/document/10366",
                                        "color": "#f25e18",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/F.png",
                                        "nameShort": "F Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 17
                                }
                            },
                            {},
                            {
                                "transitDetails": {
                                    "stopDetails": {
                                        "arrivalStop": {
                                            "name": "125 St",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.811108,
                                                    "longitude": -73.952347
                                                }
                                            }
                                        },
                                        "arrivalTime": "2025-09-20T09:04:00Z",
                                        "departureStop": {
                                            "name": "34 St-Herald Sq",
                                            "location": {
                                                "latLng": {
                                                    "latitude": 40.749718,
                                                    "longitude": -73.987822999999992
                                                }
                                            }
                                        },
                                        "departureTime": "2025-09-20T08:50:00Z"
                                    },
                                    "localizedValues": {
                                        "arrivalTime": {
                                            "time": {
                                                "text": "5:04 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        },
                                        "departureTime": {
                                            "time": {
                                                "text": "4:50 AM"
                                            },
                                            "timeZone": "America/New_York"
                                        }
                                    },
                                    "headsign": "Norwood - 205 St",
                                    "headway": "1200s",
                                    "transitLine": {
                                        "agencies": [
                                            {
                                                "name": "MTA New York City Transit",
                                                "phoneNumber": "+1 718-330-1234",
                                                "uri": "http://www.mta.info/"
                                            }
                                        ],
                                        "name": "D Train (6 Av Express)",
                                        "uri": "https://new.mta.info/document/9486",
                                        "color": "#f25e18",
                                        "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/D.png",
                                        "nameShort": "D Line",
                                        "textColor": "#ffffff",
                                        "vehicle": {
                                            "name": {
                                                "text": "Subway"
                                            },
                                            "type": "SUBWAY",
                                            "iconUri": "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                                        }
                                    },
                                    "stopCount": 6
                                }
                            },
                            {},
                            {},
                            {},
                            {},
                            {},
                            {},
                            {},
                            {}
                        ]
                    }
                ],
                "distanceMeters": 22462,
                "duration": "3582s",
                "travelAdvisory": {
                    "transitFare": {
                        "currencyCode": "USD",
                        "units": "2",
                        "nanos": 900000000
                    }
                },
                "localizedValues": {
                    "distance": {
                        "text": "14.0 mi"
                    },
                    "duration": {
                        "text": "1 hour 0 mins"
                    },
                    "staticDuration": {
                        "text": "1 hour 0 mins"
                    },
                    "transitFare": {
                        "text": "$2.90"
                    }
                }
            }
        ]
    }
};

