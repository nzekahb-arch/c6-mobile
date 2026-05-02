import axios from "axios";

const baseUrl = "https://jsonplaceholder.typicode.com"


const axiosClient = axios.create({
    baseURL: baseUrl,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
});

export  const fetchPostsData = async () => {
            try {
                const response = await axiosClient.get("/posts");
                console.log(response.data);
                return response.data;
            } catch (error) {
                console.error("Error fetching posts:", error);
            }
        };

        const posthData = async (userData:any) => {
            try {
                const response = await axiosClient.post("/users", userData);
                return response.data;
            } catch (error) {
                console.error("Error fetching posts:", error);
            }
        };

        const userData = {name: "bonaventure", email: "nzra@yaho.com"}
        posthData(userData)

        

        



