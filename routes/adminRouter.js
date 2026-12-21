const express = require('express')
const router = express.Router()
const admincontroller = require('../controllers/admincontroller')
const {adminAuth,userAuth,login} = require('../middlewares/auth')
const categorycontroller = require('../controllers/categorycontroller')
const productcontroller = require('../controllers/productcontroller')
const orderscontroller = require('../controllers/ordercontroller')
const brandcontroller = require('../controllers/brandcontroller')
const offerController = require('../controllers/offercontroller')


//admin controller and user controller
router.get('/login',admincontroller.loadlogin)
router.post('/login',admincontroller.loginverification)
router.get('/dashboard',adminAuth,admincontroller.dashboard)
router.get('/users',adminAuth,admincontroller.loadusers)
router.post('/blockUnblock/:userId',admincontroller.blockUnblock)
router.get('/user/Search',adminAuth,admincontroller.searchuser)
router.post('/user/clear',admincontroller.clear)
router.get('/logout',admincontroller.logout)




//category routes
router.route('/category')
    .get(adminAuth,categorycontroller.categoryInfo)
    .post(categorycontroller.addcategory)
router.route('/category/new')
    .get(adminAuth,categorycontroller.addcategorypage)
router.route('/category/search')
    .get(categorycontroller.categorySearch)
router.route('/category/clear')
    .post(categorycontroller.categoryclear)
router.route('/category/:categoryId')
    .put(adminAuth,categorycontroller.editcategory)
    .delete(categorycontroller.deleteCategory)
router.route('/category/:categoryId/edit')
    .get(adminAuth,categorycontroller.editcategorypage)





//product routes
router.route('/product')
    .get(adminAuth,productcontroller.productpage)
    .post(productcontroller.addproduct)
router.route('/product/new')
    .get(adminAuth,productcontroller.addproductpage)
router.route('/product/search')
    .get(productcontroller.searchproduct)
router.route('/product/clear')
    .post(productcontroller.productclear)
router.route('/product/:productId')
    .put(productcontroller.editproduct)
    .delete(productcontroller.deleteProduct)
router.route('/product/:productId/edit')
    .get(productcontroller.editproductpage)


//orders routes 
router.get('/orders',adminAuth,orderscontroller.getorders) 
router.post('/updatestatus',orderscontroller.updatestatus)
router.get('/orderdetails/:orderId',orderscontroller.orderdetails) 
router.post('/searchorder',orderscontroller.searchorder)
router.post('/statusfilter',orderscontroller.statusfilter)
router.post('/Datefilter',orderscontroller.Datefilter)
router.post('/cancelorder',orderscontroller.cancelorder)
 


//brand routes
router.route('/brands')
    .get(adminAuth,brandcontroller.getbrands)
    .post(brandcontroller.registerbrand)
router.route('/brands/new')
    .get(adminAuth,brandcontroller.addbrand)
router.route('/brand/search')
    .get(brandcontroller.brandSearch)
router.route('/brand/clear')
    .post(brandcontroller.brandclear)
router.route('/brands/:brandId')
    .put(brandcontroller.editbrand)
    .delete(brandcontroller.deletebrand)
router.route('/brands/:brandId/edit')
    .get(brandcontroller.editbrandpage)


//admin offers
router.route('/offers')
    .get(adminAuth,offerController.offersPage)
    .post(offerController.addOffer)
router.route('/offers/:offerId')
    .get(admincontroller.getOffer)
    .put(admincontroller.editOffer)
    .delete(admincontroller.deleteOffer)

//salesReport 
router.get('/SalesReport',adminAuth,admincontroller.SalesReport)
router.post('/filterSalesReport',admincontroller.filterSalesReport)
router.get('/downloadSalesReport',admincontroller.downloadSalesReport)
router.get('/download-excel',admincontroller.downloadExcelReport);
router.post('/sales-report-filter',admincontroller.salesReportFilter)


//coupon routes
router.route('/coupons')
    .get(adminAuth,admincontroller.couponPage)
    .post(admincontroller.addCoupon)
router.route('/coupons/:couponId')
    .get(admincontroller.couponEditDetails)
    .put(admincontroller.editCoupon)
    .delete(admincontroller.deleteCoupon)


//dashboard chart 
router.get('/dashboard/data/:filter',admincontroller.getChartData);


//return order admin 
router.get('/orders/:id/returns',admincontroller.returnProduct)
router.patch('/orders/:orderId/returns/:itemId',admincontroller.updateReturnStatus);


module.exports = router; 