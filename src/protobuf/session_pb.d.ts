import * as jspb from 'google-protobuf'

import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'

export class ResponseMetadata extends jspb.Message {
  getStatus(): StatusCode
  setStatus(value: StatusCode): ResponseMetadata

  getMessage(): string
  setMessage(value: string): ResponseMetadata

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): ResponseMetadata.AsObject
  static toObject(
    includeInstance: boolean,
    msg: ResponseMetadata
  ): ResponseMetadata.AsObject
  static serializeBinaryToWriter(
    message: ResponseMetadata,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): ResponseMetadata
  static deserializeBinaryFromReader(
    message: ResponseMetadata,
    reader: jspb.BinaryReader
  ): ResponseMetadata
}

export namespace ResponseMetadata {
  export type AsObject = {
    status: StatusCode
    message: string
  }
}

export class UserContextMsg extends jspb.Message {
  getInterestsList(): Array<string>
  setInterestsList(value: Array<string>): UserContextMsg
  clearInterestsList(): UserContextMsg
  addInterests(value: string, index?: number): UserContextMsg

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): UserContextMsg.AsObject
  static toObject(
    includeInstance: boolean,
    msg: UserContextMsg
  ): UserContextMsg.AsObject
  static serializeBinaryToWriter(
    message: UserContextMsg,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): UserContextMsg
  static deserializeBinaryFromReader(
    message: UserContextMsg,
    reader: jspb.BinaryReader
  ): UserContextMsg
}

export namespace UserContextMsg {
  export type AsObject = {
    interestsList: Array<string>
  }
}

export class ItineraryConfigMsg extends jspb.Message {
  getLocation(): string
  setLocation(value: string): ItineraryConfigMsg

  getStartTime(): google_protobuf_timestamp_pb.Timestamp | undefined
  setStartTime(
    value?: google_protobuf_timestamp_pb.Timestamp
  ): ItineraryConfigMsg
  hasStartTime(): boolean
  clearStartTime(): ItineraryConfigMsg

  getEndTime(): google_protobuf_timestamp_pb.Timestamp | undefined
  setEndTime(value?: google_protobuf_timestamp_pb.Timestamp): ItineraryConfigMsg
  hasEndTime(): boolean
  clearEndTime(): ItineraryConfigMsg

  getQuery(): string
  setQuery(value: string): ItineraryConfigMsg

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): ItineraryConfigMsg.AsObject
  static toObject(
    includeInstance: boolean,
    msg: ItineraryConfigMsg
  ): ItineraryConfigMsg.AsObject
  static serializeBinaryToWriter(
    message: ItineraryConfigMsg,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): ItineraryConfigMsg
  static deserializeBinaryFromReader(
    message: ItineraryConfigMsg,
    reader: jspb.BinaryReader
  ): ItineraryConfigMsg
}

export namespace ItineraryConfigMsg {
  export type AsObject = {
    location: string
    startTime?: google_protobuf_timestamp_pb.Timestamp.AsObject
    endTime?: google_protobuf_timestamp_pb.Timestamp.AsObject
    query: string
  }
}

export class ActivityBlockMsg extends jspb.Message {
  getName(): string
  setName(value: string): ActivityBlockMsg

  getStart(): google_protobuf_timestamp_pb.Timestamp | undefined
  setStart(value?: google_protobuf_timestamp_pb.Timestamp): ActivityBlockMsg
  hasStart(): boolean
  clearStart(): ActivityBlockMsg

  getEnd(): google_protobuf_timestamp_pb.Timestamp | undefined
  setEnd(value?: google_protobuf_timestamp_pb.Timestamp): ActivityBlockMsg
  hasEnd(): boolean
  clearEnd(): ActivityBlockMsg

  getReasoning(): string
  setReasoning(value: string): ActivityBlockMsg

  getSuggestedActivityTypesList(): Array<string>
  setSuggestedActivityTypesList(value: Array<string>): ActivityBlockMsg
  clearSuggestedActivityTypesList(): ActivityBlockMsg
  addSuggestedActivityTypes(value: string, index?: number): ActivityBlockMsg

  getSearchQuery(): string
  setSearchQuery(value: string): ActivityBlockMsg

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): ActivityBlockMsg.AsObject
  static toObject(
    includeInstance: boolean,
    msg: ActivityBlockMsg
  ): ActivityBlockMsg.AsObject
  static serializeBinaryToWriter(
    message: ActivityBlockMsg,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): ActivityBlockMsg
  static deserializeBinaryFromReader(
    message: ActivityBlockMsg,
    reader: jspb.BinaryReader
  ): ActivityBlockMsg
}

export namespace ActivityBlockMsg {
  export type AsObject = {
    name: string
    start?: google_protobuf_timestamp_pb.Timestamp.AsObject
    end?: google_protobuf_timestamp_pb.Timestamp.AsObject
    reasoning: string
    suggestedActivityTypesList: Array<string>
    searchQuery: string
  }
}

export class PlanMsg extends jspb.Message {
  getActivitiesList(): Array<ActivityBlockMsg>
  setActivitiesList(value: Array<ActivityBlockMsg>): PlanMsg
  clearActivitiesList(): PlanMsg
  addActivities(value?: ActivityBlockMsg, index?: number): ActivityBlockMsg

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): PlanMsg.AsObject
  static toObject(includeInstance: boolean, msg: PlanMsg): PlanMsg.AsObject
  static serializeBinaryToWriter(
    message: PlanMsg,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): PlanMsg
  static deserializeBinaryFromReader(
    message: PlanMsg,
    reader: jspb.BinaryReader
  ): PlanMsg
}

export namespace PlanMsg {
  export type AsObject = {
    activitiesList: Array<ActivityBlockMsg.AsObject>
  }
}

export class PlaceMsg extends jspb.Message {
  getName(): string
  setName(value: string): PlaceMsg

  getAddress(): string
  setAddress(value: string): PlaceMsg

  getLat(): number
  setLat(value: number): PlaceMsg

  getLng(): number
  setLng(value: number): PlaceMsg

  getPlaceId(): string
  setPlaceId(value: string): PlaceMsg

  getSource(): PlaceAPISource
  setSource(value: PlaceAPISource): PlaceMsg

  getDescription(): string
  setDescription(value: string): PlaceMsg

  getRating(): number
  setRating(value: number): PlaceMsg

  getMaxRating(): number
  setMaxRating(value: number): PlaceMsg

  getNRatings(): number
  setNRatings(value: number): PlaceMsg

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): PlaceMsg.AsObject
  static toObject(includeInstance: boolean, msg: PlaceMsg): PlaceMsg.AsObject
  static serializeBinaryToWriter(
    message: PlaceMsg,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): PlaceMsg
  static deserializeBinaryFromReader(
    message: PlaceMsg,
    reader: jspb.BinaryReader
  ): PlaceMsg
}

export namespace PlaceMsg {
  export type AsObject = {
    name: string
    address: string
    lat: number
    lng: number
    placeId: string
    source: PlaceAPISource
    description: string
    rating: number
    maxRating: number
    nRatings: number
  }
}

export class PlanRequest extends jspb.Message {
  getUserContext(): UserContextMsg | undefined
  setUserContext(value?: UserContextMsg): PlanRequest
  hasUserContext(): boolean
  clearUserContext(): PlanRequest

  getItineraryConfig(): ItineraryConfigMsg | undefined
  setItineraryConfig(value?: ItineraryConfigMsg): PlanRequest
  hasItineraryConfig(): boolean
  clearItineraryConfig(): PlanRequest

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): PlanRequest.AsObject
  static toObject(
    includeInstance: boolean,
    msg: PlanRequest
  ): PlanRequest.AsObject
  static serializeBinaryToWriter(
    message: PlanRequest,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): PlanRequest
  static deserializeBinaryFromReader(
    message: PlanRequest,
    reader: jspb.BinaryReader
  ): PlanRequest
}

export namespace PlanRequest {
  export type AsObject = {
    userContext?: UserContextMsg.AsObject
    itineraryConfig?: ItineraryConfigMsg.AsObject
  }
}

export class PlanResponse extends jspb.Message {
  getPlan(): PlanMsg | undefined
  setPlan(value?: PlanMsg): PlanResponse
  hasPlan(): boolean
  clearPlan(): PlanResponse

  getMetadata(): ResponseMetadata | undefined
  setMetadata(value?: ResponseMetadata): PlanResponse
  hasMetadata(): boolean
  clearMetadata(): PlanResponse

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): PlanResponse.AsObject
  static toObject(
    includeInstance: boolean,
    msg: PlanResponse
  ): PlanResponse.AsObject
  static serializeBinaryToWriter(
    message: PlanResponse,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): PlanResponse
  static deserializeBinaryFromReader(
    message: PlanResponse,
    reader: jspb.BinaryReader
  ): PlanResponse
}

export namespace PlanResponse {
  export type AsObject = {
    plan?: PlanMsg.AsObject
    metadata?: ResponseMetadata.AsObject
  }
}

export class PlaceRequest extends jspb.Message {
  getActivityBlock(): ActivityBlockMsg | undefined
  setActivityBlock(value?: ActivityBlockMsg): PlaceRequest
  hasActivityBlock(): boolean
  clearActivityBlock(): PlaceRequest

  getStartingLat(): number
  setStartingLat(value: number): PlaceRequest

  getStartingLng(): number
  setStartingLng(value: number): PlaceRequest

  getSearchRadius(): number
  setSearchRadius(value: number): PlaceRequest

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): PlaceRequest.AsObject
  static toObject(
    includeInstance: boolean,
    msg: PlaceRequest
  ): PlaceRequest.AsObject
  static serializeBinaryToWriter(
    message: PlaceRequest,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): PlaceRequest
  static deserializeBinaryFromReader(
    message: PlaceRequest,
    reader: jspb.BinaryReader
  ): PlaceRequest
}

export namespace PlaceRequest {
  export type AsObject = {
    activityBlock?: ActivityBlockMsg.AsObject
    startingLat: number
    startingLng: number
    searchRadius: number
  }
}

export class PlaceResponse extends jspb.Message {
  getPlace(): PlaceMsg | undefined
  setPlace(value?: PlaceMsg): PlaceResponse
  hasPlace(): boolean
  clearPlace(): PlaceResponse

  getActivity(): ActivityBlockMsg | undefined
  setActivity(value?: ActivityBlockMsg): PlaceResponse
  hasActivity(): boolean
  clearActivity(): PlaceResponse

  getMetadata(): ResponseMetadata | undefined
  setMetadata(value?: ResponseMetadata): PlaceResponse
  hasMetadata(): boolean
  clearMetadata(): PlaceResponse

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): PlaceResponse.AsObject
  static toObject(
    includeInstance: boolean,
    msg: PlaceResponse
  ): PlaceResponse.AsObject
  static serializeBinaryToWriter(
    message: PlaceResponse,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): PlaceResponse
  static deserializeBinaryFromReader(
    message: PlaceResponse,
    reader: jspb.BinaryReader
  ): PlaceResponse
}

export namespace PlaceResponse {
  export type AsObject = {
    place?: PlaceMsg.AsObject
    activity?: ActivityBlockMsg.AsObject
    metadata?: ResponseMetadata.AsObject
  }
}

export class GeocodeRequest extends jspb.Message {
  getInput(): string
  setInput(value: string): GeocodeRequest

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): GeocodeRequest.AsObject
  static toObject(
    includeInstance: boolean,
    msg: GeocodeRequest
  ): GeocodeRequest.AsObject
  static serializeBinaryToWriter(
    message: GeocodeRequest,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): GeocodeRequest
  static deserializeBinaryFromReader(
    message: GeocodeRequest,
    reader: jspb.BinaryReader
  ): GeocodeRequest
}

export namespace GeocodeRequest {
  export type AsObject = {
    input: string
  }
}

export class GeocodeResponse extends jspb.Message {
  getLatitude(): number
  setLatitude(value: number): GeocodeResponse

  getLongitude(): number
  setLongitude(value: number): GeocodeResponse

  getMetadata(): ResponseMetadata | undefined
  setMetadata(value?: ResponseMetadata): GeocodeResponse
  hasMetadata(): boolean
  clearMetadata(): GeocodeResponse

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): GeocodeResponse.AsObject
  static toObject(
    includeInstance: boolean,
    msg: GeocodeResponse
  ): GeocodeResponse.AsObject
  static serializeBinaryToWriter(
    message: GeocodeResponse,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): GeocodeResponse
  static deserializeBinaryFromReader(
    message: GeocodeResponse,
    reader: jspb.BinaryReader
  ): GeocodeResponse
}

export namespace GeocodeResponse {
  export type AsObject = {
    latitude: number
    longitude: number
    metadata?: ResponseMetadata.AsObject
  }
}

export class ReverseGeocodeRequest extends jspb.Message {
  getLatitude(): number
  setLatitude(value: number): ReverseGeocodeRequest

  getLongitude(): number
  setLongitude(value: number): ReverseGeocodeRequest

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): ReverseGeocodeRequest.AsObject
  static toObject(
    includeInstance: boolean,
    msg: ReverseGeocodeRequest
  ): ReverseGeocodeRequest.AsObject
  static serializeBinaryToWriter(
    message: ReverseGeocodeRequest,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): ReverseGeocodeRequest
  static deserializeBinaryFromReader(
    message: ReverseGeocodeRequest,
    reader: jspb.BinaryReader
  ): ReverseGeocodeRequest
}

export namespace ReverseGeocodeRequest {
  export type AsObject = {
    latitude: number
    longitude: number
  }
}

export class ReverseGeocodeResponse extends jspb.Message {
  getAddress(): string
  setAddress(value: string): ReverseGeocodeResponse

  getCity(): string
  setCity(value: string): ReverseGeocodeResponse

  getState(): string
  setState(value: string): ReverseGeocodeResponse

  getCountry(): string
  setCountry(value: string): ReverseGeocodeResponse

  getMetadata(): ResponseMetadata | undefined
  setMetadata(value?: ResponseMetadata): ReverseGeocodeResponse
  hasMetadata(): boolean
  clearMetadata(): ReverseGeocodeResponse

  serializeBinary(): Uint8Array
  toObject(includeInstance?: boolean): ReverseGeocodeResponse.AsObject
  static toObject(
    includeInstance: boolean,
    msg: ReverseGeocodeResponse
  ): ReverseGeocodeResponse.AsObject
  static serializeBinaryToWriter(
    message: ReverseGeocodeResponse,
    writer: jspb.BinaryWriter
  ): void
  static deserializeBinary(bytes: Uint8Array): ReverseGeocodeResponse
  static deserializeBinaryFromReader(
    message: ReverseGeocodeResponse,
    reader: jspb.BinaryReader
  ): ReverseGeocodeResponse
}

export namespace ReverseGeocodeResponse {
  export type AsObject = {
    address: string
    city: string
    state: string
    country: string
    metadata?: ResponseMetadata.AsObject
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
