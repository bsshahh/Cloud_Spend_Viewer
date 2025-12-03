import { loadSpendData } from "../utils/loadData.utils.js";

export const getSpendData = (req, res) => {
  let data = loadSpendData();
  
  const { 
    cloud, team, env, month, sort, order = "desc", 
    page = 1, limit = 10, 
    getAll = false  // Add this flag
  } = req.query;

  // Filtering
  if (cloud && cloud !== "All") data = data.filter(i => i.cloud_provider === cloud);
  if (team && team !== "All") data = data.filter(i => i.team === team);
  if (env && env !== "All") data = data.filter(i => i.env === env);
  if (month) data = data.filter(i => i.date.startsWith(month));

  // Sorting
  if (sort) {
    data.sort((a, b) => {
      const direction = order === "asc" ? 1 : -1;
      if (sort === "cost_usd") return direction * (a.cost_usd - b.cost_usd);
      if (sort === "date") return direction * (new Date(a.date) - new Date(b.date));
      return direction * String(a[sort]).localeCompare(String(b[sort]));
    });
  }

  // Summary section (using ALL filtered data)
  const totalSpend = data.reduce((sum, item) => sum + item.cost_usd, 0);
  const spendByCloud = data.reduce((acc, item) => {
    acc[item.cloud_provider] = (acc[item.cloud_provider] || 0) + item.cost_usd;
    return acc;
  }, {});

  // If getAll flag is true, return all data
  if (getAll === "true") {
    return res.json({
      summary: {
        total_spend: totalSpend.toFixed(2),
        spend_by_cloud: spendByCloud
      },
      records: data.length,
      data: data 
    });
  }

  // Otherwise, return paginated data
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedData = data.slice(startIndex, endIndex);
  const totalPages = Math.ceil(data.length / limitNum);

  res.json({
    summary: {
      total_spend: totalSpend.toFixed(2),
      spend_by_cloud: spendByCloud
    },
    records: data.length,
    pagination: {
      currentPage: pageNum,
      totalPages: totalPages,
      pageSize: limitNum,
      totalRecords: data.length,
      hasNextPage: pageNum < totalPages,
      hasPrevPage: pageNum > 1
    },
    data: paginatedData
  });
};