'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAvatarGroupGridConstants } from '@/app/components/AvatarGroup/constants/PageAvatarGroupGrid.constant';
import { PageAvatarGroupPeopleConstants } from '@/app/components/AvatarGroup/constants/PageAvatarGroupPeople.constant';
import { PageAvatarImageConstants } from '@/app/components/Avatar/constants/PageAvatarImage.constant';
import classNames from 'classnames';
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageAvatarGroupGrid() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='grid' className='scroll-mt-14'>Grid</Typography>

      <Demo>
        <PageAvatarGroupGridPreview />
        <PageAvatarGroupGridCode />
      </Demo>
    </Section>
  );
}

function PageAvatarGroupGridPreview() {
  // 0. Данные
  const modes = PageAvatarGroupGridConstants;
  const people = PageAvatarGroupPeopleConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          isGrid
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {modes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <AvatarGroup size={10} variant='secondary' isGrid={item.isGrid}>
                  {people.map((person, personIndex) => (
                    <Avatar key={personIndex}>
                      {person.useImage && (
                        <Avatar.View
                          src={PageAvatarImageConstants}
                          alt={person.initials}
                        />
                      )}
                      <Avatar.Fallback>{person.initials}</Avatar.Fallback>
                    </Avatar>
                  ))}
                </AvatarGroup>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.isGrid ? 'true' : 'false'}
                </Typography>
              </div>
            </li>

            {index !== modes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageAvatarGroupGridCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <AvatarGroup size={10} variant='secondary' isGrid>
      <Avatar>
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>АН</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>ИС</Avatar.Fallback>
      </Avatar>
    </AvatarGroup>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
