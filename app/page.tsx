import Image from "next/image";
import Header  from "./(components)/header";
import Block1 from './(components)/block1'
import Block2 from './(components)/block2'
import Block3 from './(components)/block3'
import Block4 from './(components)/block4'
import Footer from './(components)/footer'

export default function Home() {
  return (
    <>
      <Header/>
      <Block1/>
      <Block2/>
      <Block3/>
      <Block4/>
      <Footer/>
    </>
  );
}
