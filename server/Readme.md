Method post
http://localhost:8000/api/v1/user/register
{
    "name": "Adetoye Daniel"
    "email": "adetoyedaniel@gmail.com"
    "password": "daniel@123"
}


Method post
http://localhost:8000/api/v1/user/verify-email
{
    "email": "adetoyedaniel@gmail.com"
    "otp": "459092"
}


Method post
http://localhost:8000/api/v1/user/login
{
    "email": "adetoyedaniel@gmail.com"
    "password": "daniel@123"
}

Method get
http://localhost:8000/api/v1/user/logout
# When token user is login then uer can logout


Method put
http://localhost:8000/api/v1/user/user-avatar
avater: upload-file


Method delete
http://localhost:8000/api/v1/user/deleleImage?


Method put
http://localhost:8000/api/v1/user/id

{
    "email": "adetoyedaniel@gmail.com"
    "moblie": "08108790725",
    "password": "daniel123",
    "name": "Daniel Kehinde"
}


http://localhost:8000/api/v1/user/forgot-password
{
     "email": "adetoyedaniel@gmail.com"
}


Method post
http://localhost:8000/api/v1/user/verifyEmail
{
    "email": "adetoyedaniel@gmail.com"
    "otp": "434278"
}

Method post
http://localhost:8000/api/v1/user/reset-password
{
     email": "adetoyedaniel@gmail.com"
    "newPassword": "Daniel@123",
    "confirmPassword": "Daniel@123",

}

Method get
http://localhost:8000/api/v1/user/user-details



Method post
#
http://localhost:8000/api/v1/category/uploadImages
images: file_images




Method post
#
http://localhost:8000/api/v1/category/create
{
    "name": "Men",
    "parentId": "4959596495669559596956959959",
    "parentCatName":  "Fashion"

}



Method get
#
http://localhost:8000/api/v1/category/


Method get
#
http://localhost:8000/api/v1/category/get/count


Method get
#
http://localhost:8000/api/v1/category/get/count/subCat


Method put
http://localhost:8000/api/v1/category/get/count/updatedCategory

{
    "name": "
}


Product
Method post
http://localhost:8000/api/v1/product/create

{
    "name": "Apple Watch Series",
    "description": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo excepturi voluptatum atque temporibus tempore debitis culpa quasi placeat tenetur amet!",
    "images": "",
    "brand": "Fashion",
    "price": "50.00",
    "oldPrice": "58.00",
    "catName": "wellness",
    "catId": "13945434539035040204920",
    "subCatId": "",
    "subCat: "",
    <!-- "subCatName": "", -->
    "thirdsubCat": "",
    <!-- "thirdsubCatName": "", -->
    "thirdsubCatId": "",
    "category": [],
    "countInStock": "100",
    "rating": "5",
    "isFeatured": true,
    "discount": "10",
    "productRam": [],
    "size": ['S', 'M'],
    "productWeight": [],
    "location": ,
    "dateCreated": "",
}


Product
Method get
http://localhost:8000/api/v1/product/getAllProducts


Product
Method get
http://localhost:8000/api/v1/product/getAllProductsByCatId/54522309332494u0934



Product Rating
Method get
http://localhost:8000/api/v1/product/getAllProductsByRating?rating=42949494449043434044&rating=4


Product Rating
Method get
http://localhost:8000/api/v1/product/getProductsCount

Featured Products
Method get
http://localhost:8000/api/v1/product/getAllFeaturedProducts



delete Products
Method delete
http://localhost:8000/api/v1/product/2435366737336556564645

Method get
http://localhost:8000/api/v1/product/getProduct



Method post
http://localhost:8000/api/v1/product/cart/add

{
    "userId": "49504054505050494500955023"
    "productId": "4994493923248540948349094"
    "quantity": 1
}


Method get
http://localhost:8000/api/v1/product/cart/get



Method get
http://localhost:8000/api/v1/product/cart/update-qty
{
    "_id": "45654345224456645y546535",
    "qty": "2"
}


Method delete
http://localhost:8000/api/v1/product/cart/delete-cart-item
{
    "productId": "42424342312424244244242"
    "userId": "35590459053504355454535555",
    "_id": "58584533349049054404939340954",
}


Method post
http://localhost:8000/api/v1/product/cart/myList{
    "productId": "42424342312424244244242"
    "userId": "35590459053504355454535555",
    "productTitle": "Apple Watch Series",
    "image": "https//image",
    "rating" "5",
    "price": "500",
    "oldPrice": "200",
    "brand": "Apple",
    "discount": "10"
}