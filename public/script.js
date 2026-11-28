// JQuery
// $(".search-button").on('click', function (){
//   $.ajax({
//     url: `https://www.omdbapi.com/?i=tt3896198&apikey=5bc604c4&s=${$('.input-keyword').val()}`,
//     success: (results) => {
//       const movies = results.Search;
//       let cards = "";
//       movies.forEach((m) => {
//         cards += showCards(m);
//       });
//       $(".movie-container").html(cards);
//       // ketika tombol detail di-klik
//       $(".modal-btn").on("click", function () {
//         $.ajax({
//           url: `https://www.omdbapi.com/?i=${$(this).data("imdbid")}&apikey=5bc604c4`,
//           success: (m) => {
//             const movieDetail = showMovieDetail(m);
//             $(".modal-body").html(movieDetail);
//           },
//           error: (e) => {
//             console.log(e.responseText);
//           },
//         });
//       });
//       // aria-hidden
//       $("#movieDetailModal").on("hide.bs.modal", function () {
//         if (document.activeElement) {
//           document.activeElement.blur();
//         }
//       });
//     },
//     error: (e) => {
//       console.log(e.responseText);
//     },
//   });
// });

// const { response } = require("express");

// Fetch
// const searchButton = document.querySelector(".search-button");
// searchButton.addEventListener("click", function () {
//   const inputKeyword = document.querySelector(".input-keyword");
//   fetch(
//     `https://www.omdbapi.com/?i=tt3896198&apikey=5bc604c4&s=${inputKeyword.value}`,
//   )
//     .then((response) => response.json())
//     .then((response) => {
//       const movies = response.Search;
//       let cards = "";
//       movies.forEach((m) => (cards += showCards(m)));
//       const movieContainer = document.querySelector(".movie-container");
//       movieContainer.innerHTML = cards;

//       // tombol detail di-klik
//       const modalDetailBtn = document.querySelectorAll(".modal-btn");
//       modalDetailBtn.forEach(btn => {
//         btn.addEventListener("click", function () {
//           const imdbId = this.dataset.imdbid;
//           fetch(`https://www.omdbapi.com/?i=${$(this).data("imdbid")}&apikey=5bc604c4`)
//             .then(response => response.json())
//             .then(m => {
//               const movieDetail = showMovieDetail(m);
//               const modalBody = document.querySelector(".modal-body");
//               modalBody.innerHTML = movieDetail;
//             });
//         });
//       });
//     })
//     .catch((error) => {
//       const movieContainer = document.querySelector(".movie-container");
//       movieContainer.innerHTML = `
//         <div class="col-12 mt-2">
//           <div class="alert alert-danger d-flex align-items-center" role="alert">
//             <svg class="bi flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 16 16" role="img" aria-label="Danger:">
//               <path d="M8.982 1.566a1.13 1.13 0 0 0-1.964 0L.165 13.233c-.457.778.091 1.767.982 1.767h13.706c.89 0 1.438-.99.982-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0l-.35-3.507A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
//             </svg>
//             <div class="alert-message"></div>
//           </div>
//         </div>`;
//       movieContainer.querySelector(".alert-message").textContent =
//         `Film tidak ditemukan: ${error.message}`;
//     });
// });

const searchButton = document.querySelector(".search-button");
searchButton.addEventListener("click", async function () {
  try {
    const inputKeyword = document.querySelector(".input-keyword");
    const movies = await getMovies(inputKeyword.value);
    updateUI(movies);
  } catch (error) {
    errorAlert(error);
  }
});

function getMovies(keyword) {
  return fetch(`/api/movies?keyword=${encodeURIComponent(keyword)}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(response.status + " (Unauthorized)");
      }
      return response.json();
    })
    .then((response) => {
      if (response.Response === "False") {
        throw new Error(response.Error);
      }
      return response.Search;
    });
}

function updateUI(movies) {
  let cards = "";
  movies.forEach((m) => (cards += showCards(m)));
  const movieContainer = document.querySelector(".movie-container");
  movieContainer.innerHTML = cards;
}

// gabisa pakai addEventListener pada forEach modal-btn
// pake event binding
document.addEventListener("click", async function (e) {
  try {
    if (e.target.classList.contains("modal-btn")) {
      const imdbId = e.target.dataset.imdbid;
      const movieDetail = await getMovieDetail(imdbId);
      updateModal(movieDetail);
    }
  } catch (error) {
    // console.log(error);
    errorAlertModal(error);
  }
});

function getMovieDetail(imdbid) {
  return fetch(`/api/movie-detail?imdbid=${encodeURIComponent(imdbid)}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      return response.json();
    })
    .then((m) => {
      if (m.Response === "False") {
        throw new Error(m.Error);
      }
      return m;
    });
}

function updateModal(m) {
  const movieDetail = showMovieDetail(m);
  const modalBody = document.querySelector(".modal-body");
  modalBody.innerHTML = movieDetail;
}

// aria-hidden
const movieDetailModal = document.getElementById("movieDetailModal");

movieDetailModal.addEventListener("hide.bs.modal", function () {
  if (document.activeElement) {
    document.activeElement.blur();
  }
});

function errorAlert(error) {
  const errorUI = `<div class="alert alert-danger d-flex align-items-center" role="alert">
    <svg class="bi flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 16 16" role="img" aria-label="Danger:">
      <path fill="currentColor" d="M8.982 1.566a1.13 1.13 0 0 0-1.964 0L.165 13.233c-.457.778.091 1.767.982 1.767h13.706c.89 0 1.438-.99.982-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0l-.35-3.507A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
    </svg>
    <div>
      ${error}
    </div>
  </div>`;
  const movieContainer = document.querySelector(".movie-container");
  movieContainer.innerHTML = errorUI;
}

function errorAlertModal(error) {
  const errorUIModal = `<div class="alert alert-danger d-flex align-items-center" role="alert">
    <svg class="bi flex-shrink-0 me-2" width="24" height="24" viewBox="0 0 16 16" role="img" aria-label="Danger:">
      <path fill="currentColor" d="M8.982 1.566a1.13 1.13 0 0 0-1.964 0L.165 13.233c-.457.778.091 1.767.982 1.767h13.706c.89 0 1.438-.99.982-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0l-.35-3.507A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
    </svg>
    <div>
      ${error}
    </div>
  </div>`;
  const modalBody = document.querySelector(".modal-body");
  modalBody.innerHTML = errorUIModal;
}

function showCards(m) {
  return `<div class="col-md-4 my-3">
          <section class="card">
            <img src="${m.Poster}" class="card-img-top" alt="img of ${m.Title}"/>
            <div class="card-body">
            <h4 class="card-title">${m.Title}</h4>
              <h6 class="card-subtitle mb-2 text-muted">${m.Year}</h6>
              <a href="#" class="btn btn-primary modal-btn" data-bs-toggle="modal" data-bs-target="#movieDetailModal" data-imdbID="${m.imdbID}">Show Details</a>
            </div>
          </section>
        </div>`;
}

function showMovieDetail(m) {
  return `<div class="container-fluid">
            <div class="row">
              <div class="col-md-3">
                <img src="${m.Poster}" class="img-fluid" alt="">
              </div>
              <div class="col-md">
                <ul class="list-group">
                  <li class="list-group-item"><strong>${m.Title}</strong></li>
                  <li class="list-group-item">Director: <strong>${m.Director}</strong></li>
                  <li class="list-group-item">Actors: <strong>${m.Actors}</strong></li>
                  <li class="list-group-item">Writer: <strong>${m.Writer}</strong></li>
                  <li class="list-group-item">Plot:<br><strong>${m.Plot}</strong></li>
                </ul>
              </div>
            </div>
          </div>`;
}
