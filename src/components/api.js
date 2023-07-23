import { GreeterClient } from "./proto/GreetingServiceClientPb";
import { GreeterClient } from "../protobuf/session_pb";
import { GreetRequest } from "./proto/greeting_pb";


const greetClient = async (name: string) => {
 const EnvoyURL = "http://localhost:8000";
 const client = new GreeterClient(EnvoyURL);
 const request = new GreetRequest();
 request.setName(name);
 const response = await client.greet(request, {});
 console.log(response);
 const div = document.getElementById("response");
 if (div) div.innerText = response.getMessage();
};