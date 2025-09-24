import { Step } from "./steps"

export interface Route {
    legs: Legs[]
    distanceMeters: number
    duration: string
    travelAdvisory: {
        transitFare: {
            currencyCode: string,
            units: string,
            nanos: number
        }
    }
    localizedValues: {
        distance: {
            text: string
        },
        duration: {
            text: string
        },
        staticDuration: {
            text: string
        },
        transitFare: {
            text: string
        }
    }
}

export interface Legs {
    steps: Step[]
}