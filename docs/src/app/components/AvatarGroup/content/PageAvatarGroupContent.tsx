'use client';

import { PageAvatarGroupTocConstants } from '@/app/components/AvatarGroup/constants/PageAvatarGroupToc.constant';
import PageAvatarGroupAnatomy from '@/app/components/AvatarGroup/design/PageAvatarGroupAnatomy';
import PageAvatarGroupApi from '@/app/components/AvatarGroup/design/PageAvatarGroupApi';
import PageAvatarGroupArticle from '@/app/components/AvatarGroup/design/PageAvatarGroupArticle';
import PageAvatarGroupCount from '@/app/components/AvatarGroup/design/PageAvatarGroupCount';
import PageAvatarGroupGrid from '@/app/components/AvatarGroup/design/PageAvatarGroupGrid';
import PageAvatarGroupMain from '@/app/components/AvatarGroup/design/PageAvatarGroupMain';
import PageAvatarGroupMax from '@/app/components/AvatarGroup/design/PageAvatarGroupMax';
import PageAvatarGroupOverlap from '@/app/components/AvatarGroup/design/PageAvatarGroupOverlap';
import PageAvatarGroupSize from '@/app/components/AvatarGroup/design/PageAvatarGroupSize';
import { Content } from '@/shared/app/components/Content';

type PageAvatarGroupContentProps = {
  mainDemoCode: string;
};

export default function PageAvatarGroupContent(props: PageAvatarGroupContentProps) {
  return (
    <Content toc={PageAvatarGroupTocConstants}>
      <PageAvatarGroupArticle />
      <PageAvatarGroupMain code={props.mainDemoCode} />
      <PageAvatarGroupAnatomy />
      <PageAvatarGroupMax />
      <PageAvatarGroupCount />
      <PageAvatarGroupSize />
      <PageAvatarGroupGrid />
      <PageAvatarGroupOverlap />
      <PageAvatarGroupApi />
    </Content>
  );
}
