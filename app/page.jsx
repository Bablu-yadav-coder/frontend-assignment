'use client'

import { useRef, useState } from "react";
import styles from "./page.module.css";



export default function Home() {

  const [isSelected, setIsSelected] = useState(0);

  const high = useRef();
  const galleryContainer = useRef();


  const imgs = [{ id: "/d.jpg" }, { id: "/a.jpg" }, { id: "/b.jpg" }, { id: "/c.jpg" }]

  const [images, setImages] = useState(imgs);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      id: URL.createObjectURL(file), // create local URL
      file,
    }));
  
    setImages((prev) => [...newImages, ...prev]);
  };




  const handleSelected = (index) => {
    setIsSelected(index)
    high.current.style.left = `calc(${index * 33.33}% + 6px)`
    console.log(isSelected)

  }





  const handleScrollRight = () => {
    galleryContainer.current.style.scrollBehavior = "linear";
    galleryContainer.current.scrollLeft += 190;

  }

  const handleScrollLeft = () => {
    galleryContainer.current.style.scrollBehavior = "smooth";
    galleryContainer.current.scrollLeft -= 190;

  }

  return (
    <div className={styles.page}>


      <div className={styles.container_left}>

      </div>


      <div className={styles.container_right} style={{ background: "none" }}>

        <div className={styles.box}>


          <div className={styles.icon_container}>

            <div>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
              </svg>

            </div>

            <span className={styles.content_icon}>

              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>

            </span>


          </div>



          <div className={styles.firstContainer}>

            <div className={styles.highlight} ref={high}></div>
            <button
              className={isSelected === 0 ? styles.selected : styles.btns}
              onClick={() => handleSelected(0)}

            >About Me</button>

            <button
              className={isSelected === 1 ? styles.selected : styles.btns}
              onClick={() => handleSelected(1)}
            >Experiences</button>

            <button
              className={isSelected === 2 ? styles.selected : styles.btns}
              onClick={() => handleSelected(2)}
            >Recommended</button>


          </div>



          <div className={styles.content}>



            {isSelected === 0 &&

              <div className={styles.content_container}>

                <p>

                  Aspiring Full-Stack Developer with strong knowledge of Java, JavaScript, React.js, and modern web
                  development technologies.
<br />
                  Experienced in building responsive, user-friendly web applications and
                  interactive projects.

                  Passionate about problem-solving, learning new technologies, and creating impactful
                  software solutions.

                  {/*                  

                  Aspiring Full-Stack Developer with strong knowledge of Java, JavaScript, React.js, and modern web
                  development technologies. Experienced in building responsive, user-friendly web applications and
                  interactive projects. Passionate about problem-solving, learning new technologies, and creating impactful
                  software solutions.

                  <br /><br />

                  Aspiring Full-Stack Developer with strong knowledge of Java, JavaScript, React.js, and modern web
                  development technologies. Experienced in building responsive, user-friendly web applications and
                  interactive projects. Passionate about problem-solving, learning new technologies, and creating impactful
                  software solutions.

                  <br /><br />

                  Aspiring Full-Stack Developer with strong knowledge of Java, JavaScript, React.js, and modern web
                  development technologies. Experienced in building responsive, user-friendly web applications and
                  interactive projects. Passionate about problem-solving, learning new technologies, and creating impactful
                  software solutions. */}

                </p>

              </div>


            }


            {isSelected === 1 &&

              <div className={styles.content_container}>

                
                  <b>  WonderLust</b> | Node.js, Express.js, MongoDB, Cloudinary <br />

                  <ul>
                    <li>  Built a <b> hotel booking platform </b> allowing users to Create, View, Edit, and Delete listings. </li>
                    <li> Implemented user authentication and integrated image upload functionality using Cloudinary.</li>
                    <li> Managed async operations, error handling, and form validation for smooth user experience</li>


                  </ul> <br />
                  <b>Pro-Connect</b> | Next.js | Express.js | MongoDB | Socket.io <br />
                  <ul>

                    <li> Built a <b> professional networking web application</b> to connect professionals. </li>
                    <li> Implemented secure authentication & authorization for protected user access. </li>
                    <li> Developed real-time messaging using Socket.io to enable instant, reliable chat between users </li>


                  </ul>
                

              </div>

            }




            {isSelected === 2 &&
              <div className={styles.content_container}>

                <p>
                  Aspiring Full-Stack Developer with strong knowledge of Java, JavaScript, React.js, and modern web
                  development technologies. Experienced in building responsive, user-friendly web applications and
                  interactive projects. Passionate about problem-solving, learning new technologies, and creating impactful
                  software solutions.

                </p>

              </div>

            }

          </div>


        </div>


        <span className={styles.horizontalLine}> </span>



        <div className={styles.gallery_container} style={{ position: "relative" }}>

          <div className={styles.gallery_box}>
            <button className={styles.gallery_Btn}>Gallery</button>

            <div className={styles.gallery_Icons}>
              <label htmlFor="img" className={styles.addImg_Btn} >

                <svg xmlns="http://www.w3.org/2000/svg" style={{ height: "0.8rem", marginRight: "0.3rem", color: "white" }} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <p>ADD IMAGE</p>


              </label>

              <input
                id="img"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="mb-4"
                placeholder=" "
                hidden
              />

              <svg
                onClick={handleScrollLeft}

                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>


              <svg
                onClick={handleScrollRight}
                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>


            </div>

          </div>

          <div className={styles.icon_container}>

            <div>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
              </svg>

            </div>

            <span className={styles.content_icon}>

              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </span>


          </div>


          <div className={styles.img_container}>


            <div className={styles.img_box} ref={galleryContainer}>


              {images.map((img) => (
                <span className={styles.images} key={img.id}>
                  <img
                    src={`${img.id}`}
                    alt="preview"
                    className="h-[160px] w-[160px] object-cover rounded-xl"
                  />
                </span>
              ))}

            </div>


          </div>


        </div>


        <span className={styles.horizontalLine}> </span>



      </div>



    </div>
  );
}
