import * as jspb from "google-protobuf";

import type * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";

export class ResponseMetadata extends jspb.Message {
  getStatus(): StatusCode;
  setStatus(value: StatusCode): ResponseMetadata;

  getMessage(): string;
  setMessage(value: string): ResponseMetadata;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResponseMetadata.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: ResponseMetadata,
  ): ResponseMetadata.AsObject;
  static serializeBinaryToWriter(
    message: ResponseMetadata,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): ResponseMetadata;
  static deserializeBinaryFromReader(
    message: ResponseMetadata,
    reader: jspb.BinaryReader,
  ): ResponseMetadata;
}

export namespace ResponseMetadata {
  export interface AsObject {
    status: StatusCode;
    message: string;
  }
}

export class UserAccountMsg extends jspb.Message {
  getFirstName(): string;
  setFirstName(value: string): UserAccountMsg;

  getLastName(): string;
  setLastName(value: string): UserAccountMsg;

  getEmail(): string;
  setEmail(value: string): UserAccountMsg;

  getPassword(): string;
  setPassword(value: string): UserAccountMsg;

  getUsername(): string;
  setUsername(value: string): UserAccountMsg;

  getInterestsList(): string[];
  setInterestsList(value: string[]): UserAccountMsg;
  clearInterestsList(): UserAccountMsg;
  addInterests(value: string, index?: number): UserAccountMsg;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UserAccountMsg.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: UserAccountMsg,
  ): UserAccountMsg.AsObject;
  static serializeBinaryToWriter(
    message: UserAccountMsg,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): UserAccountMsg;
  static deserializeBinaryFromReader(
    message: UserAccountMsg,
    reader: jspb.BinaryReader,
  ): UserAccountMsg;
}

export namespace UserAccountMsg {
  export interface AsObject {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    username: string;
    interestsList: string[];
  }
}

export class ItineraryConfigMsg extends jspb.Message {
  getLocation(): string;
  setLocation(value: string): ItineraryConfigMsg;

  getCreatorId(): string;
  setCreatorId(value: string): ItineraryConfigMsg;

  getCreatedAt(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setCreatedAt(
    value?: google_protobuf_timestamp_pb.Timestamp,
  ): ItineraryConfigMsg;
  hasCreatedAt(): boolean;
  clearCreatedAt(): ItineraryConfigMsg;

  getStartTime(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setStartTime(
    value?: google_protobuf_timestamp_pb.Timestamp,
  ): ItineraryConfigMsg;
  hasStartTime(): boolean;
  clearStartTime(): ItineraryConfigMsg;

  getEndTime(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setEndTime(
    value?: google_protobuf_timestamp_pb.Timestamp,
  ): ItineraryConfigMsg;
  hasEndTime(): boolean;
  clearEndTime(): ItineraryConfigMsg;

  getQuery(): string;
  setQuery(value: string): ItineraryConfigMsg;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ItineraryConfigMsg.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: ItineraryConfigMsg,
  ): ItineraryConfigMsg.AsObject;
  static serializeBinaryToWriter(
    message: ItineraryConfigMsg,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): ItineraryConfigMsg;
  static deserializeBinaryFromReader(
    message: ItineraryConfigMsg,
    reader: jspb.BinaryReader,
  ): ItineraryConfigMsg;
}

export namespace ItineraryConfigMsg {
  export interface AsObject {
    location: string;
    creatorId: string;
    createdAt?: google_protobuf_timestamp_pb.Timestamp.AsObject;
    startTime?: google_protobuf_timestamp_pb.Timestamp.AsObject;
    endTime?: google_protobuf_timestamp_pb.Timestamp.AsObject;
    query: string;
  }
}

export class ActivityBlockMsg extends jspb.Message {
  getName(): string;
  setName(value: string): ActivityBlockMsg;

  getStart(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setStart(value?: google_protobuf_timestamp_pb.Timestamp): ActivityBlockMsg;
  hasStart(): boolean;
  clearStart(): ActivityBlockMsg;

  getEnd(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setEnd(value?: google_protobuf_timestamp_pb.Timestamp): ActivityBlockMsg;
  hasEnd(): boolean;
  clearEnd(): ActivityBlockMsg;

  getReasoning(): string;
  setReasoning(value: string): ActivityBlockMsg;

  getSuggestedActivityTypesList(): string[];
  setSuggestedActivityTypesList(value: string[]): ActivityBlockMsg;
  clearSuggestedActivityTypesList(): ActivityBlockMsg;
  addSuggestedActivityTypes(value: string, index?: number): ActivityBlockMsg;

  getSearchQuery(): string;
  setSearchQuery(value: string): ActivityBlockMsg;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ActivityBlockMsg.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: ActivityBlockMsg,
  ): ActivityBlockMsg.AsObject;
  static serializeBinaryToWriter(
    message: ActivityBlockMsg,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): ActivityBlockMsg;
  static deserializeBinaryFromReader(
    message: ActivityBlockMsg,
    reader: jspb.BinaryReader,
  ): ActivityBlockMsg;
}

export namespace ActivityBlockMsg {
  export interface AsObject {
    name: string;
    start?: google_protobuf_timestamp_pb.Timestamp.AsObject;
    end?: google_protobuf_timestamp_pb.Timestamp.AsObject;
    reasoning: string;
    suggestedActivityTypesList: string[];
    searchQuery: string;
  }
}

export class PlanMsg extends jspb.Message {
  getActivitiesList(): ActivityBlockMsg[];
  setActivitiesList(value: ActivityBlockMsg[]): PlanMsg;
  clearActivitiesList(): PlanMsg;
  addActivities(value?: ActivityBlockMsg, index?: number): ActivityBlockMsg;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PlanMsg.AsObject;
  static toObject(includeInstance: boolean, msg: PlanMsg): PlanMsg.AsObject;
  static serializeBinaryToWriter(
    message: PlanMsg,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): PlanMsg;
  static deserializeBinaryFromReader(
    message: PlanMsg,
    reader: jspb.BinaryReader,
  ): PlanMsg;
}

export namespace PlanMsg {
  export interface AsObject {
    activitiesList: ActivityBlockMsg.AsObject[];
  }
}

export class PlaceMsg extends jspb.Message {
  getName(): string;
  setName(value: string): PlaceMsg;

  getAddress(): string;
  setAddress(value: string): PlaceMsg;

  getLat(): number;
  setLat(value: number): PlaceMsg;

  getLng(): number;
  setLng(value: number): PlaceMsg;

  getPlaceId(): string;
  setPlaceId(value: string): PlaceMsg;

  getSource(): PlaceAPISource;
  setSource(value: PlaceAPISource): PlaceMsg;

  getDescription(): string;
  setDescription(value: string): PlaceMsg;

  getRating(): number;
  setRating(value: number): PlaceMsg;

  getMaxRating(): number;
  setMaxRating(value: number): PlaceMsg;

  getNRatings(): number;
  setNRatings(value: number): PlaceMsg;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PlaceMsg.AsObject;
  static toObject(includeInstance: boolean, msg: PlaceMsg): PlaceMsg.AsObject;
  static serializeBinaryToWriter(
    message: PlaceMsg,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): PlaceMsg;
  static deserializeBinaryFromReader(
    message: PlaceMsg,
    reader: jspb.BinaryReader,
  ): PlaceMsg;
}

export namespace PlaceMsg {
  export interface AsObject {
    name: string;
    address: string;
    lat: number;
    lng: number;
    placeId: string;
    source: PlaceAPISource;
    description: string;
    rating: number;
    maxRating: number;
    nRatings: number;
  }
}

export class CreateUserRequest extends jspb.Message {
  getUserDetails(): UserAccountMsg | undefined;
  setUserDetails(value?: UserAccountMsg): CreateUserRequest;
  hasUserDetails(): boolean;
  clearUserDetails(): CreateUserRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateUserRequest.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: CreateUserRequest,
  ): CreateUserRequest.AsObject;
  static serializeBinaryToWriter(
    message: CreateUserRequest,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): CreateUserRequest;
  static deserializeBinaryFromReader(
    message: CreateUserRequest,
    reader: jspb.BinaryReader,
  ): CreateUserRequest;
}

export namespace CreateUserRequest {
  export interface AsObject {
    userDetails?: UserAccountMsg.AsObject;
  }
}

export class CreateUserResponse extends jspb.Message {
  getUserId(): string;
  setUserId(value: string): CreateUserResponse;

  getMetadata(): ResponseMetadata | undefined;
  setMetadata(value?: ResponseMetadata): CreateUserResponse;
  hasMetadata(): boolean;
  clearMetadata(): CreateUserResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateUserResponse.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: CreateUserResponse,
  ): CreateUserResponse.AsObject;
  static serializeBinaryToWriter(
    message: CreateUserResponse,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): CreateUserResponse;
  static deserializeBinaryFromReader(
    message: CreateUserResponse,
    reader: jspb.BinaryReader,
  ): CreateUserResponse;
}

export namespace CreateUserResponse {
  export interface AsObject {
    userId: string;
    metadata?: ResponseMetadata.AsObject;
  }
}

export class PlanRequest extends jspb.Message {
  getUserId(): string;
  setUserId(value: string): PlanRequest;

  getItineraryConfig(): ItineraryConfigMsg | undefined;
  setItineraryConfig(value?: ItineraryConfigMsg): PlanRequest;
  hasItineraryConfig(): boolean;
  clearItineraryConfig(): PlanRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PlanRequest.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: PlanRequest,
  ): PlanRequest.AsObject;
  static serializeBinaryToWriter(
    message: PlanRequest,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): PlanRequest;
  static deserializeBinaryFromReader(
    message: PlanRequest,
    reader: jspb.BinaryReader,
  ): PlanRequest;
}

export namespace PlanRequest {
  export interface AsObject {
    userId: string;
    itineraryConfig?: ItineraryConfigMsg.AsObject;
  }
}

export class PlanResponse extends jspb.Message {
  getPlan(): PlanMsg | undefined;
  setPlan(value?: PlanMsg): PlanResponse;
  hasPlan(): boolean;
  clearPlan(): PlanResponse;

  getMetadata(): ResponseMetadata | undefined;
  setMetadata(value?: ResponseMetadata): PlanResponse;
  hasMetadata(): boolean;
  clearMetadata(): PlanResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PlanResponse.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: PlanResponse,
  ): PlanResponse.AsObject;
  static serializeBinaryToWriter(
    message: PlanResponse,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): PlanResponse;
  static deserializeBinaryFromReader(
    message: PlanResponse,
    reader: jspb.BinaryReader,
  ): PlanResponse;
}

export namespace PlanResponse {
  export interface AsObject {
    plan?: PlanMsg.AsObject;
    metadata?: ResponseMetadata.AsObject;
  }
}

export class PlaceRequest extends jspb.Message {
  getActivityBlock(): ActivityBlockMsg | undefined;
  setActivityBlock(value?: ActivityBlockMsg): PlaceRequest;
  hasActivityBlock(): boolean;
  clearActivityBlock(): PlaceRequest;

  getStartingLat(): number;
  setStartingLat(value: number): PlaceRequest;

  getStartingLng(): number;
  setStartingLng(value: number): PlaceRequest;

  getSearchRadius(): number;
  setSearchRadius(value: number): PlaceRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PlaceRequest.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: PlaceRequest,
  ): PlaceRequest.AsObject;
  static serializeBinaryToWriter(
    message: PlaceRequest,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): PlaceRequest;
  static deserializeBinaryFromReader(
    message: PlaceRequest,
    reader: jspb.BinaryReader,
  ): PlaceRequest;
}

export namespace PlaceRequest {
  export interface AsObject {
    activityBlock?: ActivityBlockMsg.AsObject;
    startingLat: number;
    startingLng: number;
    searchRadius: number;
  }
}

export class PlaceResponse extends jspb.Message {
  getPlace(): PlaceMsg | undefined;
  setPlace(value?: PlaceMsg): PlaceResponse;
  hasPlace(): boolean;
  clearPlace(): PlaceResponse;

  getActivity(): ActivityBlockMsg | undefined;
  setActivity(value?: ActivityBlockMsg): PlaceResponse;
  hasActivity(): boolean;
  clearActivity(): PlaceResponse;

  getMetadata(): ResponseMetadata | undefined;
  setMetadata(value?: ResponseMetadata): PlaceResponse;
  hasMetadata(): boolean;
  clearMetadata(): PlaceResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PlaceResponse.AsObject;
  static toObject(
    includeInstance: boolean,
    msg: PlaceResponse,
  ): PlaceResponse.AsObject;
  static serializeBinaryToWriter(
    message: PlaceResponse,
    writer: jspb.BinaryWriter,
  ): void;
  static deserializeBinary(bytes: Uint8Array): PlaceResponse;
  static deserializeBinaryFromReader(
    message: PlaceResponse,
    reader: jspb.BinaryReader,
  ): PlaceResponse;
}

export namespace PlaceResponse {
  export interface AsObject {
    place?: PlaceMsg.AsObject;
    activity?: ActivityBlockMsg.AsObject;
    metadata?: ResponseMetadata.AsObject;
  }
}

export enum StatusCode {
  SUCCESS = 0,
  FAILED = 1,
  ERROR = 2,
}
export enum PlaceAPISource {
  SOURCE_UNKNOWN = 0,
  GOOGLE_MAPS = 1,
  FOURSQUARE = 2,
}
