import { ConciergeBackendClient } from '@/protobuf/SessionServiceClientPb'
import { CreateUserRequest, UserAccountMsg } from '@/protobuf/session_pb'
import { ENVOY_URL } from './constants'

const createUser = async (
  username: string,
  firstName: string,
  lastName: string,
  email: string,
  password: string
) => {
  const userDetails = new UserAccountMsg()
  userDetails
    .setUsername(username)
    .setEmail(email)
    .setFirstName(firstName)
    .setLastName(lastName)
    .setPassword(password)

  const request = new CreateUserRequest()
  request.setUserDetails(userDetails)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.createUser(request, {})
  return response.toObject()
}

const createItinerary = async (
  username: string,
  firstName: string,
  lastName: string,
  email: string,
  password: string
) => {
  const userDetails = new UserAccountMsg()
  userDetails
    .setUsername(username)
    .setEmail(email)
    .setFirstName(firstName)
    .setLastName(lastName)
    .setPassword(password)

  const request = new CreateUserRequest()
  request.setUserDetails(userDetails)

  const client = new ConciergeBackendClient(ENVOY_URL)
  const response = await client.createUser(request, {})
  return response.toObject()
}

export { createUser, createItinerary }
