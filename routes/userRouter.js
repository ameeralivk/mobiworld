const express = require('express')
const router = express.Router()
const usercontroller = require('../controllers/usercontroller')
const passport =  require('passport')
const userschema = require('../models/user')
const {userAuth,login} = require('../middlewares/auth')
const homecontroller = require('../controllers/homecontroller')
const { rotate } = require('pdfkit')
const  {fetchAuth} = require('../middlewares/auth')
const multer = require('multer');
const storage = multer.memoryStorage(); // or diskStorage
const singleUpload = require('../config/multer')
const footercontroller = require('../controllers/footercontroller')

router.get('/register',usercontroller.loadregisterpage)
router.get('/verify-otp',usercontroller.loadverify)
router.post('/register',usercontroller.register)
router.get('/login',usercontroller.Loadlogin)
router.post('/verify-otp',usercontroller.verifyOtp);
router.post('/resetOtp',usercontroller.resetOtp);
router.get('/resendOtp',usercontroller.resendOtp)
router.get('/pageNotFound',usercontroller.pageNotFound)
router.post('/login',usercontroller.login)
router.get('/',usercontroller.loadhome)
router.get('/logout',usercontroller.logout)
router.get('/forgetOtp',usercontroller.forgetOtp)
router.post('/resetpassOtp',usercontroller.resetpassOtp)
router.get('/passresetpage',usercontroller.passresetpage)
router.post('/passreset',usercontroller.passreset)
router.get('/shoppage',usercontroller.shoppage)
router.get('/auth/google',passport.authenticate('google',{scope:['profile','email']}));
router.get('/auth/google/callback',passport.authenticate('google',{failureRedirect:'/login'}),(req,res)=>{
      req.session.User = req.user
      res.redirect('/')
    });
module.exports = router;

//home routes
router.get('/productmainpage/:productId',homecontroller.getproductmainpage)
router.get('/getfilterpage',homecontroller.getfilterpage)
router.route('/cart')
    .get(userAuth,homecontroller.getcart)
    .post(homecontroller.addtocart)
router.route('/cart/:productId')
    .put(homecontroller.updatequantity)
    .delete(homecontroller.deletecartbutton)
router.get('/checkoutpage',homecontroller.checkoutpage)
router.get('/searchmain/search',homecontroller.searchmain)
router.post('/paymentpage',homecontroller.paymentpage)
router.get('/getpaymentpage',userAuth,homecontroller.getpaymentpage)
router.post('/orderplacedpage',homecontroller.orderplacedpage)
router.get('/paymentsuccesspage',userAuth,homecontroller.getpaymentsuccesspage)
router.get('/download-invoice/:id',userAuth,homecontroller.pdfdownload)
router.post('/returnOrder',userAuth,homecontroller.returnorder)
router.get('/wishlist',userAuth,homecontroller.getwishlist)
router.post('/create-razorpay-order',homecontroller.createRazorpayOrder)
router.post('/verify-payment',homecontroller.verifypayment)
router.get('/paymentfailedpage',userAuth,homecontroller.paymentfailedpage)
router.get('/retry-payment/:orderId',userAuth,homecontroller.retryPayment)
router.post('/retry-verify-payment',userAuth,homecontroller.retryverify)
//order
router.get('/order',userAuth,homecontroller.orderpage)
router.get('/pagination/:id',homecontroller.pagination)

//profile routes
router.get('/profile',userAuth,homecontroller.getprofilepage)
router.get('/editprofile',homecontroller.geteditpage)
router.post('/editprofile',homecontroller.editprofile)
router.post('/otpcheck',homecontroller.checkotp)
router.route('/address')
    .get(userAuth,homecontroller.addresspage)
    .post(homecontroller.registeraddress)
router.route('/address/new')
    .get(userAuth,homecontroller.addaddress)
router.route('/address/:addressId')
    .put(homecontroller.editaddresspost)
    .delete(userAuth,homecontroller.deleteaddress)
router.route('/address/:addressId/edit')
    .get(userAuth,homecontroller.editaddress)

//wallet routes
router.get('/getwallet',userAuth,homecontroller.getwallet)
router.get('/wallet/filter',homecontroller.walletfilter)


//add offer
router.post('/addoffer',userAuth,homecontroller.addOffer)
router.post('/removeoffer',userAuth,homecontroller.removeoffer)

router.route('/wishlist/:productId')
    .post(fetchAuth,homecontroller.toggleWishlist)
    .delete(fetchAuth,homecontroller.removeFromWishlist)

router.get('/aboutus',homecontroller.aboutUs)
router.post('/upload-profile-picture',singleUpload.single('profilePicture'),usercontroller.profilePitcherUpload)
router.get('/shippingPage',footercontroller.shippingPage)
router.get('/returnPolicy',footercontroller.returnPolicyPage)
router.get('/termsAndCondition',footercontroller.termsAndCondition)