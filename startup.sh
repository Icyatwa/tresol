#! /bin/sh

#this is the shell program to start all of the itsam project in one go

# set the working directory 
cd ~/Documents/itsam/

# first of all we are going to start the database 
# echo 'starting the database operations....\n'
# cd itsam_database
# echo 'starting the database dockerizartion....\n'
# sudo docker build -t itsam_database:latest .
# sudo docker run -d --name itsam_database -p 5423:5432 itsam_database:latest
# cd ../
# echo 'database dockerizartion done\n'
# other database processes are to be done manually 

#starting the backend server 
echo 'starting the backend server ....\n'
cd itsam_backend/
npm run start &
sleep 10
cd ../
echo 'backend server up and running on port 5000\n'

# starting the checkout managing server 
echo 'starting the checkout server ....\n'
cd itsam_checkout
npm run start &
sleep 10
cd ../
echo 'checkout server up and running on port 5001\n'

# starting the dashboard app
echo 'starting the dashboard app ....\n'
cd itsam_dashboard 
# building the project
npm run build & 
sleep 10
# serving the app 
npm run preview &
sleep 10
cd ../
echo 'dashboard is up and running\n'

# starting the frontend server 
echo 'starting the frontend app ....\n'
cd itsam_frontend
# building the project 
npm run build &
sleep 10
# serving the project 
npm run preview &
sleep 10
cd ../
echo 'frontend is up and running\n'

