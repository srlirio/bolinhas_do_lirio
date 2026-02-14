import { getMedias } from '@/actions/midia'
import HomeClient from '@/components/HomeClient'

export default async function Home() {
  const medias = await getMedias()

  return <HomeClient initialMedias={medias} />
}
