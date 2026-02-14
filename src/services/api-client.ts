import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "cc1c8d4106604fa39be0721e6c1e35c3",
  },
});
