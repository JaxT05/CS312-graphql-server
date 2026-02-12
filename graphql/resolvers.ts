import { WeatherInterface } from "@/mongoose/weather/interface";
import { findByZip, updateByZip } from "@/mongoose/weather/services";
export const resolvers = {
  Query: {
    weather: async (_: string, param: WeatherInterface) => {
      const data = await findByZip(param.zip);
      return [data];
    },
  },
  Mutation: {
    weather: async (_: string, param: { data: WeatherInterface }) => {
      await updateByZip(param.data.zip, param.data);
      const data = await findByZip(param.data.zip);
      return [data];
    },
  },
};

// import {db} from "./data";

// interface WeatherInterface {
//     zip: string;
//     weather: string;
//     tempC: string;
//     tempF: string;
//     friends: string[];
// }

// export const resolvers = {
//     Query: {
//         weather: async (_: string, param: WeatherInterface) => {
//             const localWeatherData = db.find((data) => data.zip === param.zip)
//             if (!localWeatherData) return [];
//           const friendsWeatherData = (localWeatherData.friends).map((friendZip) => db.find((friendData) => friendData.zip === friendZip));
//         return [localWeatherData, ...friendsWeatherData]
// }
//     },
//     Mutation: {
//         weather: async (_: string, param: {data: WeatherInterface}) => {
//             return [db.find(item => item.zip === param.data.zip)];
//         }
//     }
// };
