import Layout from '@/components/Layout'
import EditForm from '@/components/EditForm'
import { WebSite } from "@/components/StructuredData"

export default function Home(props) {
  return (
    <>
    <WebSite />
    <Layout navState={{ about: true }}>
      <h1 className="font-semibold py-2">Create a test case</h1>
      <EditForm />
    </Layout>
    </>
  )
}

export const metadata = {
  title: 'jsPerf - JavaScript benchmark & original jsPerf.com mirror',
  description: 'jsPerf.app is the original jsperf.com mirror and online JavaScript performance benchmark test runner. Open-source, human-built and maintained.',
  alternates: {
    canonical: 'https://jsperf.app'
  }
}
