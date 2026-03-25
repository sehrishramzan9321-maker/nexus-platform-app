import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Button } from "./Button";

interface Props {
  onAddMeeting?: (meetings: string[]) => void;
}

const CalendarComponent: React.FC<Props> = ({ onAddMeeting }) => {
  const [date, setDate] = useState<Date>(new Date());
  const [meetings, setMeetings] = useState<string[]>([]);

  const handleAddMeeting = () => {
    const newMeeting = date.toDateString()
    if (!meetings.includes(newMeeting)) {
      const updated = [...meetings, newMeeting];
      setMeetings(updated);

      if (onAddMeeting) {
        onAddMeeting(updated);
      }
    }
  };

  // ✅ REMOVE FUNCTION
  const handleRemoveMeeting = (dateToRemove: string) => {
    const updated = meetings.filter(m => m !== dateToRemove);
    setMeetings(updated);

    if (onAddMeeting) {
      onAddMeeting(updated);
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Schedule Meeting</h2>

      <Calendar
        onChange={(value) => setDate(value as Date)}
        value={date}
      />

      <Button className="mt-4 w-full" onClick={handleAddMeeting}>
        Add Availability
      </Button>

      <div className="mt-3 text-sm">
        Selected: {date.toDateString()}
      </div>

      {/* LIST */}
      <div className="mt-4">
        <h3 className="font-medium">Your Availability:</h3>

        {meetings.length > 0 ? (
          <ul className="space-y-2 mt-2">
            {meetings.map((meeting, index) => (
              <li key={index} className="flex justify-between bg-gray-100 p-2 rounded">
                <span>📅 {meeting}</span>

                {/* ❌ REMOVE BUTTON */}
                <button
                  onClick={() => handleRemoveMeeting(meeting)}
                  className="text-red-500"
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No availability added</p>
        )}
      </div>
    </div>
  );
};

export default CalendarComponent;