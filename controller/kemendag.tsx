import BaseClient from "../base/base";
import { databaseConfig } from "../config/db";
import { imaGeoEconomicsModel } from "../models/ImaGeoEkonomics";
import { Op, Sequelize } from "sequelize";

import type { Request, Response } from "express";

/**
 * @swagger 
 * /api/v1/getAll:
 *   get:
 *     summary: Get all IMA Geo Economics data with pagination
 *     tags: [Kemendag GeoSig] 
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Items per page
 *     responses:
 *       200:
 *         description: List of geo economics data
 *       500:
 *         description: Internal server error
 * 
 * /api/v1/getById/{id}/{id_issue}:
 *   get:
 *     summary: Get specific geo economics data by ID and Issue ID
 *     tags: [Kemendag GeoSig]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID
 *       - in: path
 *         name: id_issue
 *         required: true
 *         schema:
 *           type: string
 *         description: The Issue ID
 *     responses:
 *       200:
 *         description: Geo economics data
 *       404:
 *         description: Data not found
 *       500:
 *         description: Internal server error
 * /api/v1/updateBookmark/{id}/{id_issue}:
 *   put:
 *     summary: Update bookmark status for geo economics data
 *     tags: [Kemendag GeoSig]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: id_issue
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bookmark
 *             properties:
 *               bookmark:
 *                 type: boolean
 *                 description: Bookmark status (true/false)
 *     responses:
 *       200:
 *         description: Successfully updated bookmark
 *       404:
 *         description: Record not found
 *       500:
 *         description: Internal server error
 */
class KemendagController extends BaseClient { 
    constructor(){
        super();
        this._client = databaseConfig;
    }

    getAll = async (req: Request, res: Response) => {
        try {
            const startTime = new Date();
            const { page=1,limit=10} = req.query;
            const pageNumber = parseInt(page as string, 10);
            const limitNumber = parseInt(limit as string, 10);
            const offset = (pageNumber - 1) * limitNumber;
            const result = await imaGeoEconomicsModel.findAndCountAll({
                limit: limitNumber,
                offset: offset,
                order: [['created_at', 'DESC']]
            })
            const endTime = new Date();
            const duration = endTime.getTime() - startTime.getTime();
            res.status(200).json(await this.response(200,{
                data: result.rows,
                paginatation: {
                    total: result.count,
                    page: pageNumber,
                    limit: limitNumber,
                    totalPage: Math.ceil(result.count / limitNumber)
                },
                message: `Data fetched successfully in ${duration} ms`,
            }))
            
        } catch (error : any) {
            res.status(500).json(await this.response(500, {
                message: 'Internal Server Error',
                error: error.message
            }));
            console.error('Error fetching data:', error);
        }
    }

    getById = async (req: Request, res: Response) => {
        try {
            const { id , id_issue } = req.params;
            const result = await imaGeoEconomicsModel.findOne({
                where: {
                    id: id,
                    id_issue: id_issue
                }
            })
            if (!result){
                return res.status(404).json(await this.response(404, {
                    message: 'Data not found'
                }));
            }
            res.status(200).json(await this.response(200, {result}));
        } catch (error : any) {
            res.status(500).json(await this.response(500, {
                message: 'Internal Server Error',
                error: error.message
            }));
            console.error('Error fetching data:', error);
        }
    }

    updateBookmark = async (req: Request, res: Response) => {
        try {
            const { id, id_issue } = req.params;
            const { bookmark } = req.body;

            if (!id || !id_issue) {
                return res.status(400).json(await this.response(400, {
                    message: 'ID and ID Issue are required'
                }));
            }
            if (typeof bookmark !== 'boolean') {
                return res.status(400).json(await this.response(400, {
                    message: 'Bookmark must be a boolean value'
                }));
            }

            const existingRecord = await imaGeoEconomicsModel.findOne({
                where: {
                    id: id,
                    id_issue: id_issue
                }
            });
            
            if (!existingRecord) {
                return res.status(404).json(await this.response(404, {
                    message: 'Data not found'
                }));
            }

            const updateData = {
                bookmark: bookmark,
                bookmarkAt: new Date()
            }

            await imaGeoEconomicsModel.update(updateData, {
                where: {
                    id: id,
                    id_issue: id_issue
                }
            });

            const updatedRecord = await imaGeoEconomicsModel.findOne({
                where: {
                    id: id,
                    id_issue: id_issue
                }
            });

            if (!updatedRecord) {
                return res.status(404).json(await this.response(404, {
                    message: 'Data not found after update'
                }));
            }

            res.status(200).json(await this.response(200, {
                message: 'Bookmark updated successfully',
                data: {
                    id: updatedRecord.get('id'),
                    id_issue: id_issue,
                    bookmark: bookmark,
                    bookmarkAt: updatedRecord.get('bookmarkAt')
                }
            }));

        } catch (error: any) {
            res.status(500).json(await this.response(500, {
                message: 'Internal Server Error',
                error: error.message
            }));
            console.error('Error updating bookmark:', error);
        }
    }
}

export default KemendagController;