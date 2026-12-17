
import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/hadis";

const emailLogin = async (email, password) => {

    const response = await axios.post(
        `${API_URL}/user/login`,
        {
            username: email,
            password: password
        }
    );

    return response.data;
};

export { emailLogin };
