import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { RouteStepComponent } from './route-step-component';


const meta = {
    component: RouteStepComponent,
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
} satisfies Meta<typeof RouteStepComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        singleStep: [
            {
                transitDetails: {
                    stopDetails: {
                        arrivalStop: {
                            name: "Lexington Av/53 St",
                            location: {
                                latLng: {
                                    latitude: 40.757553,
                                    longitude: -73.969055
                                }
                            }
                        },
                        arrivalTime: "2025-09-20T08:09:00Z",
                        departureStop: {
                            name: "63 Dr-Rego Park",
                            location: {
                                latLng: {
                                    latitude: 40.729847,
                                    longitude: -73.861603
                                }
                            }
                        },
                        departureTime: "2025-09-20T07:47:30Z"
                    },
                    localizedValues: {
                        arrivalTime: {
                            time: {
                                text: "4:09 AM"
                            },
                            timeZone: "America/New_York"
                        },
                        departureTime: {
                            time: {
                                text: "3:47 AM"
                            },
                            timeZone: "America/New_York"
                        }
                    },
                    headsign: "World Trade Center",
                    headway: "1200s",
                    transitLine: {
                        agencies: [
                            {
                                name: "MTA New York City Transit",
                                phoneNumber: "+1 718-330-1234",
                                uri: "http://www.mta.info/"
                            }
                        ],
                        name: "E Train (8 Av Local)",
                        uri: "https://new.mta.info/document/9476",
                        color: "#0039a6",
                        iconUri: "//maps.gstatic.com/mapfiles/transit/iw2/6/us-ny-mta/E.png",
                        nameShort: "E Line",
                        textColor: "#ffffff",
                        vehicle: {
                            name: {
                                text: "Subway"
                            },
                            type: "SUBWAY",
                            iconUri: "//maps.gstatic.com/mapfiles/transit/iw2/6/subway2.png"
                        }
                    },
                    stopCount: 13
                }
            },
            {
                transitDetails: {
                    stopDetails: {
                        arrivalStop: {
                            name: "Malcolm X Blvd/W 129 St",
                            location: {
                                latLng: {
                                    latitude: 40.810635,
                                    longitude: -73.943221999999992
                                }
                            }
                        },
                        arrivalTime: "2025-09-20T08:46:59Z",
                        departureStop: {
                            name: "3 Av & E 53 St",
                            location: {
                                latLng: {
                                    latitude: 40.757980599999996,
                                    longitude: -73.9690354
                                }
                            }
                        },
                        departureTime: "2025-09-20T08:22:30Z"
                    },
                    localizedValues: {
                        arrivalTime: {
                            time: {
                                text: "4:46 AM"
                            },
                            timeZone: "America/New_York"
                        },
                        departureTime: {
                            time: {
                                text: "4:22 AM"
                            },
                            timeZone: "America/New_York"
                        }
                    },
                    headsign: "Harlem 147 St Via 3 Ave Via Lenox Ave",
                    transitLine: {
                        agencies: [
                            {
                                name: "MTA",
                                uri: "https://new.mta.info/"
                            }
                        ],
                        name: "Harlem - East Village",
                        color: "#1d59b3",
                        nameShort: "M102",
                        textColor: "#ffffff",
                        vehicle: {
                            name: {
                                text: "Bus"
                            },
                            type: "BUS",
                            iconUri: "//maps.gstatic.com/mapfiles/transit/iw2/6/bus2.png"
                        }
                    },
                    stopCount: 34
                }
            },
        ]
    },
};

