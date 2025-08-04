import express from 'express';
import KemendagController from '../controller/kemendag';

const router = express.Router();
const kemendagController = new KemendagController();

router.get('/getAll', kemendagController.getAll.bind(kemendagController));

router.get('/getById/:id/:id_issue', kemendagController.getById.bind(kemendagController));

router.put('/updateBookmark/:id/:id_issue', kemendagController.updateBookmark.bind(kemendagController));

export default router;
