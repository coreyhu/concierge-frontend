import * as grpcWeb from 'grpc-web';

import * as protobuf_session_pb from '../protobuf/session_pb';


export class ConciergeBackendClient {
  constructor (hostname: string,
               credentials?: null | { [index: string]: string; },
               options?: null | { [index: string]: any; });

  createUser(
    request: protobuf_session_pb.CreateUserRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: protobuf_session_pb.CreateUserResponse) => void
  ): grpcWeb.ClientReadableStream<protobuf_session_pb.CreateUserResponse>;

  getPlan(
    request: protobuf_session_pb.PlanRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: protobuf_session_pb.PlanResponse) => void
  ): grpcWeb.ClientReadableStream<protobuf_session_pb.PlanResponse>;

}

export class ConciergeBackendPromiseClient {
  constructor (hostname: string,
               credentials?: null | { [index: string]: string; },
               options?: null | { [index: string]: any; });

  createUser(
    request: protobuf_session_pb.CreateUserRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<protobuf_session_pb.CreateUserResponse>;

  getPlan(
    request: protobuf_session_pb.PlanRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<protobuf_session_pb.PlanResponse>;

}

