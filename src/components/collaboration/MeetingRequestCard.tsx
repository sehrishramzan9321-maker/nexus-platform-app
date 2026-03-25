import React from "react";
import { Button } from "../ui/Button";

interface Props {
  name: string;
  date: string;
  onAccept: () => void;
  onDecline: () => void;
}

const MeetingRequestCard: React.FC<Props> = ({
  name,
  date,
  onAccept,
  onDecline,
}) => {
  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      <p className="font-medium">
        {name} requested a meeting on {date}
      </p>

      <div className="flex gap-2 mt-3">
        <Button onClick={onAccept}>Accept</Button>
        <Button onClick={onDecline}>Decline</Button>
      </div>
    </div>
  );
};

export default MeetingRequestCard;