API Documentation  

** Create couries
Method : POST
URL : localhost:3000/couries

BODY: 
{
  "name": "John",
  "location": { "x": 0, "y": 0 }
}


RESOPNSE:
{
    "id": "406f289f-b415-47c6-8f36-b5122e28cfac",
    "name": "John",
    "location": {
        "x": 1,
        "y": 1
    },
    "available": true,
    "activeOrder": null
}


** Create Order
Method : POST
URE : http://localhost:3000/orders

BODY :
{
"pickup": {"x":2,"y":1},
"drop": {"x":1,"y":1},
"type": "EXPRESS",
"details": "Box"
} 

RESPONSE:

{
    "order": {
        "id": "5ac190a7-08bf-4ee9-9895-4ce5111f26ab",
        "pickup": {
            "x": 2,
            "y": 1
        },
        "drop": {
            "x": 1,
            "y": 1
        },
        "type": "EXPRESS",
        "details": "Box",
        "state": "CREATED",
        "courierId": null
    },
    "assignment": {
        "success": false,
        "reason": "No couriers avaiable"
    }  
}


** Update Order state
Method: PUT
URL: http://localhost:3000/orders/:id/state

BODY:
{
	"state": "PICKED_UP"
}

RESPONSE: Sucess


The system is designed using an MVC architecture where controllers handle HTTP requests, services 
contain business logic, and models represent domain entities like Order and Courier. An in-memory 
data store is used for fast access and simplicity. Auto-assignment is implemented as a deterministic
service that selects the nearest available courier using Manhattan distance. Strict order state
transitions are enforced through a finite-state validation map. Concurrency during order creation
and courier assignment is handled using an application-level mutex (lock) to ensure atomic operations
and prevent double assignment. Courier movement and order progression are managed by a background scheduler
running at fixed intervals. In production, I would replace the in-memory store with a transactional database 
and use database-level locking or distributed locks. Another key scalability improvement would be moving 
assignment and movement logic to message queues and worker services to handle high traffic reliably
