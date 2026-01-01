import { notFound } from 'next/navigation';
import { getUserByUsername } from '../../actions';
import { ProfileClient } from './ProfileClient';

interface Props {
    params: Promise<{ username: string }>;
}

export default async function ProfilePage({ params }: Props) {
    const { username } = await params;
    const user = await getUserByUsername(decodeURIComponent(username));

    if (!user) {
        notFound();
    }

    return <ProfileClient user={user} />;
}
