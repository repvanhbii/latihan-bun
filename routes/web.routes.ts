import { Hono } from "hono";
import SchoolController from "../controllers/school.controller";
import ClassController from "../controllers/classes.controller";

const web = new Hono()
const schoolController = new SchoolController();
const classesController = new ClassController();

//route for get name school
web.get("/school", schoolController.getListData);
web.get('/school/:id', schoolController.getDetailData);
web.get('/classes', classesController.getListData);
web.get('/classes/:id', classesController.getDetailData);

export default web;