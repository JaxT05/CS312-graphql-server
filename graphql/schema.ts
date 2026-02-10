import gql from "graphql-tag";

export const typeDefs = gql`
type FriendType {
    zip: String!
    weather: String!
    }
type LocationWeatherType {
    zip: String!
    weather: String!
    tempC: String!
    tempF: String!
    friends: [FriendType]!
    chanceOfRain: String
}
input LocationWeatherInput {
    zip: String!
    weather: String
    tempC: String
    tempF: String
    friends: [String]
    chanceOfRain: String
}  
type Query {
    weather(zip: String): [LocationWeatherType]!
}
type Mutation {
    weather(data: LocationWeatherInput): [LocationWeatherType]!
}
`;
