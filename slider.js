const slide = [{
        id: 1,
        image: "https://c4.wallpaperflare.com/wallpaper/558/386/369/cheetah-animal-nature-4k-wallpaper-preview.jpg"
      },

      {
        id: 2,
        image: "https://media.istockphoto.com/id/505221662/photo/elephants-in-river.jpg?s=612x612&w=0&k=20&c=pd0-eIKu1knUVrwVJRqfIK8t_aFqSk6vnxnuZLFGvh4="
      },

      {
        id: 3,
        image: "https://wallpaperaccess.com/full/321145.jpg"
      }

    ];
    let index = 0;

    const box = document.getElementById("box");

    function showSlide(){

      box.innerHTML = "";

      const img = document.createElement("img");

      img.src = slide[index].image;

      box.appendChild(img);
    }

    function nextSlide(){

      index = (index + 1) % slide.length;

      showSlide();
    }

    function prevSlide(){

      index = (index - 1 + slide.length) % slide.length;

      showSlide();
    }
    setInterval(nextSlide, 3000);
    showSlide();