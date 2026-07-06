const Home = require("../models/home");
const Favourite = require("../models/favourite");

exports.getIndex = (req, res, next) => {
  Home.fetchAll().then(([registeredHomes]) => {
    console.log(registeredHomes);
     res.render("store/index", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb Home",
      currentPage: "index",
    })
    
  })
  
};
exports.getHomes = (req, res, next) => {
  Home.fetchAll().then(([registeredHomes]) => {
    res.render("store/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Homes List",
      currentPage: "Home",
    })
 }) ;
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  })
};

exports.getFavouriteList = (req, res, next) => {
  Favourite.getFavourites((favourites) => {
    Home.fetchAll((registeredHomes) => {
      const favouriteHomes = registeredHomes.filter((home) =>
        favourites.includes(home.id)
      );
      res.render("store/favourite-list", {
        favouriteHomes: favouriteHomes,
        pageTitle: "My Favourites",
        currentPage: "favourites",
      });
    });
  });
};
 
exports.postAddToFavourite = (req, res, next) => {
  console.log(req.body.homeId);

  Favourite.addToFavourite(req.body.homeId, (error) => {
    if (error) {
      console.log("Error while marking favourite ",error);
    }
    res.redirect("/favourites");
  });
};
exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;

  Favourite.deleteById(homeId, (error) => {
    if (error) {
      console.log("Error while removing favourite ",error);
    }
    res.redirect("/favourites");
  });
};
exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then(([homes]) => {
    const home = homes[0];
    if (!home) {
      return res.redirect("/homes");
      console.log("Home not found for ID:", homeId);
    } else { 
        res.render("store/home-detail", {
      home: home,
      pageTitle: "Home Details",
      currentPage: "home-detail",
    });  
    }


  
  });
   
  };

  
 
