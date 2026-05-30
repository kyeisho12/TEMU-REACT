import { redirect } from 'next/navigation'

export default function Page() {
  // Redirect to the static index that we moved into `public`
  redirect('/index.html')
}
