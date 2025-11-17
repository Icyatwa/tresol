#! /bin/sh
# restoring the datbase schema from the file 
echo 'attempting the restore ...\n'
pg_restore -U itsam -d itsam /Documents/itsam_database_latest.sql
echo 'restore success \n'
