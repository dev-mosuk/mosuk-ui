import avatarImage from '@/app/components/Avatar/images/avatar.jpg';

export const PageAvatarImageConstants =
  typeof avatarImage === 'string' ? avatarImage : avatarImage.src;
