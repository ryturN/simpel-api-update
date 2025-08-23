import { DataTypes } from "sequelize"
import { databaseConfig } from "../config/db"

export const imaGeoEconomicsModel = databaseConfig.define('geosig',{
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  id_issue: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  main_client_tag: {
    type: DataTypes.STRING,
    allowNull: true
  },
  client_tag: {
    type: DataTypes.STRING,
    allowNull: true
  },
  link: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  source: {
    type: DataTypes.STRING,
    allowNull: true
  },
  full_content: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  platform: {
    type: DataTypes.STRING,
    allowNull: true
  },
  link_image: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  event_name: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true
  },
  summary: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  what: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  where: {
    type: DataTypes.STRING,
    allowNull: true
  },
  when: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  why: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  who: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  how: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  product: {
    type: DataTypes.STRING,
    allowNull: true
  },
  hscode: {
    type: DataTypes.STRING,
    allowNull: true
  },
  justification: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  hs6: {
    type: DataTypes.STRING,
    allowNull: true
  },
  hs4: {
    type: DataTypes.STRING,
    allowNull: true
  },
  hs2: {
    type: DataTypes.STRING,
    allowNull: true
  },
  crawling_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  bookmark: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    allowNull: true
  },
  bookmark_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'geosig',
  schema: 'ima',
  timestamps: false,
  freezeTableName: true
});