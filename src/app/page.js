import Image from 'next/image'
import MusicCard from './components/MusicCard'

export default async function Home() {
    /**
        *[_type=='music'] {
            'songs': songs[] {
                link,
                title,
                'image': {
                    'url': image.image.asset->url,
                    'alt': image.image.alt,
                    'placeholder': image.image.asset->metadata.lqip
                }
            }
        }
     */
    const res = await fetch('https://zo79hgwj.api.sanity.io/v2021-10-21/data/query/production?query=*%5B_type%3D%3D%27music%27%5D+%7B%0A++++%27songs%27%3A+songs%5B%5D+%7B%0A++++++link%2C%0A++++++title%2C%0A++++++%27image%27%3A+%7B%0A++++++++%27url%27%3A+image.image.asset-%3Eurl%2C%0A++++++++%27alt%27%3A+image.image.alt%2C%0A++++++++%27placeholder%27%3A+image.image.asset-%3Emetadata.lqip%0A++++++%7D%0A++++%7D%0A%7D', { next: { tags: ['music'] }})
    const json = await res.json()
    console.log(json)
    const data = json.result[0]
    

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      {data.songs.map((song, idx) => {
        return <MusicCard key={`musicCard_${idx}`} link={song.link} title={song.title} image={song.image} />
      })}
    </main>
  )
}
