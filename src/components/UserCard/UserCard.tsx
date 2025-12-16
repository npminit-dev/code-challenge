import React from 'react';
import type { UserCardProps } from '../../types/user';

export const UserCard: React.FC<UserCardProps> = ({
  name,
  role,
  status,
  avatarUrl,
  layout = 'full'
}) => {
  const isCompact = layout === 'compact';

  return (
    <div className={`user-card ${layout}`}>
      <img 
        src={avatarUrl} 
        alt={`${name}'s avatar`}
        className="user-card__avatar"
      />
      <div className="user-card__content">
        <h3 className="user-card__name">{name}</h3>
        <p className="user-card__role">{role}</p>
        {!isCompact && (
          <span className={`user-card__status user-card__status--${status}`}>
            {status}
          </span>
        )}
      </div>
    </div>
  );
};