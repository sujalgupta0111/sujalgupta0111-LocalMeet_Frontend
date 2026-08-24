import { Header, Sidebar,Footer} from "@/components/layout";


const MainLayout = () => {
  return (
    <>
        <Header />
        <div><h1>Hello Dashboard</h1></div>
      <Sidebar />
      <Footer />

    </>
  );
};

export default MainLayout;