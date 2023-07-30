import { ActivityBlockMsg } from '@/protobuf/session_pb'
ActivityBlockMsg.start

interface ActivityDetails {
  activityBlock: ActivityBlockMsg
}

export default function ActivityCard({ activityBlock }: ActivityDetails) {
  activityBlock.getEnd()
  return <div></div>
}
