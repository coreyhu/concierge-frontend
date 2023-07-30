import { ConciergeBackendPromiseClient } from "@/protobuf/session_grpc_web_pb";
import { CreateUserRequest, CreateUserResponse, UserAccountMsg } from "@/protobuf/session_pb";
import { ENVOY_URL } from "./constants";


const createUser = async (
    username: string, 
    firstName: string, 
    lastName: string, 
    email: string, 
    password: string
) => {
 const client = new ConciergeBackendPromiseClient(ENVOY_URL);
 const request = new CreateUserRequest();
 const userDetails = new UserAccountMsg()
 userDetails.setUsername(username).setEmail(email).setFirstName(firstName).setLastName(lastName).setPassword(password)
 request.setUserDetails(userDetails)
 const response = await client.createUser(request, {});
 console.log(response);
 const div = document.getElementById("response");
 if (div) div.innerText = response.getUserId();
};