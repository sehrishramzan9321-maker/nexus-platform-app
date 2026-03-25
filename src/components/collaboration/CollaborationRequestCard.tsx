import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, MessageCircle } from 'lucide-react';
import { CollaborationRequest } from '../../types';
import { Card, CardBody, CardFooter } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { findUserById } from '../../data/users';
import { updateRequestStatus } from '../../data/collaborationRequests';
import { formatDistanceToNow } from 'date-fns';

interface CollaborationRequestCardProps {
  request: CollaborationRequest;
  onStatusUpdate?: (requestId: string, status: 'accepted' | 'rejected') => void;
}

export const CollaborationRequestCard: React.FC<CollaborationRequestCardProps> = ({
  request,
  onStatusUpdate,
}) => {
  const navigate = useNavigate();

  const investor = findUserById(request.investorId);
  if (!investor) return null;

  const handleAccept = () => {
    updateRequestStatus(request.id, 'accepted');
    onStatusUpdate?.(request.id, 'accepted');
  };

  const handleReject = () => {
    updateRequestStatus(request.id, 'rejected');
    onStatusUpdate?.(request.id, 'rejected');
  };

  const handleMessage = () => {
    navigate(`/chat/${investor.id}`);
  };

  const handleViewProfile = () => {
    navigate(`/profile/investor/${investor.id}`);
  };

  const getStatusBadge = () => {
    switch (request.status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'accepted':
        return <Badge variant="success">Accepted</Badge>;
      case 'rejected':
        return <Badge variant="error">Declined</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="rounded-xl shadow-sm hover:shadow-md transition-all">

      {/* BODY */}
      <CardBody className="p-4 space-y-3">

        {/* TOP */}
        <div className="flex justify-between items-start">

          {/* USER */}
          <div className="flex gap-3">
            <Avatar
              src={investor.avatarUrl}
              alt={investor.name}
              size="md"
              status={investor.isOnline ? 'online' : 'offline'}
            />

            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                {investor.name}
              </h3>
              <p className="text-xs text-gray-500">
                {formatDistanceToNow(new Date(request.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>

          {/* STATUS */}
          {getStatusBadge()}
        </div>

        {/* MESSAGE */}
        <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
          {request.message}
        </div>

      </CardBody>

      {/* FOOTER */}
      <CardFooter className="px-4 py-3 border-t bg-gray-50">

        {request.status === 'pending' ? (
          <div className="flex flex-col sm:flex-row gap-2 justify-between w-full">

            {/* LEFT BUTTONS */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<X size={14} />}
                onClick={handleReject}
              >
                Decline
              </Button>

              <Button
                variant="success"
                size="sm"
                leftIcon={<Check size={14} />}
                onClick={handleAccept}
              >
                Accept
              </Button>
            </div>

            {/* MESSAGE */}
            <Button
              variant="primary"
              size="sm"
              leftIcon={<MessageCircle size={14} />}
              onClick={handleMessage}
            >
              Message
            </Button>
          </div>
        ) : (
          <div className="flex justify-between w-full gap-2">

            <Button
              variant="outline"
              size="sm"
              leftIcon={<MessageCircle size={14} />}
              onClick={handleMessage}
            >
              Message
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={handleViewProfile}
            >
              View Profile
            </Button>
          </div>
        )}

      </CardFooter>
    </Card>
  );
};