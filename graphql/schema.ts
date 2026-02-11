import gql from "graphql-tag";

export const typeDefs = gql`
type FriendType {
    zip: String
    weather: String
    }
type LocationWeatherType {
    zip: String!
    weather: String!
    tempC: String!
    tempF: String!
    chanceOfRain: String
    friends: [String]!
}
input LocationWeatherInput {
    zip: String!
    weather: String
    tempC: String
    tempF: String
    chanceOfRain: String
    friends: [String]
}  
type Query {
    weather(zip: String): [LocationWeatherType]!
}
type Mutation {
    weather(data: LocationWeatherInput): [LocationWeatherType]!
}
`;
