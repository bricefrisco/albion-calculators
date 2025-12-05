import { useCallback, useEffect, useMemo, useState } from "react";
import AppBar from "./components/AppBar.jsx";
import {
  Box,
  Checkbox,
  Container,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import {
  getAllAPINames,
  getMaterialAPIName,
  getMaterialPrettyName,
  getResourceAPIName,
  getResourcePrettyName,
  tiers,
} from "./util.js";
import { fetchPrices } from "./api.js";

function App() {
  const [resource, setResource] = useState("BAR");
  const [amount, setAmount] = useState(100);
  const [stationFee, setStationFee] = useState("990");
  const [refiningAt, setRefiningAt] = useState("BONUS_CITY");
  const [multipleTiers, setMultipleTiers] = useState(false);
  const [stackFrom, setStackFrom] = useState("1");
  const [tier, setTier] = useState("5");

  useEffect(() => {
    fetchPrices();
  }, []);

  /**
   * Whether or not to show a material (such as ore, fiber, etc) row for a given tier
   */
  const shouldShowMaterial = useCallback(
    (t) => {
      if (!multipleTiers) {
        // If there are not multiple tiers

        // Only show the material for the selected tier
        return parseFloat(tier) === parseFloat(t);
      } else {
        // If there are multiple tiers

        // Show the material for the selected tier
        if (parseFloat(t) === parseFloat(tier)) {
          return true;
        }

        // Show resources between starting tier and selected tier
        if (
          parseFloat(t) < parseFloat(tier) &&
          parseFloat(t) > parseFloat(stackFrom)
        ) {
          const [tierBase, tierEnchant] = tier.split(".");
          const [tBase, tEnchant] = t.split(".");

          console.debug(
            "tier",
            tier,
            "t",
            t,
            "tBase",
            tBase,
            "tierEnchant",
            tierEnchant,
            "tEnchant",
            tEnchant,
          );

          let result;

          if (tierEnchant && tEnchant) {
            // Both have enchants, show only if enchants match
            result = tierEnchant === tEnchant;
            console.debug("result (1)", result);
            return result;
          }

          // Only show if tier is 2-4 or if neither have enchants
          result = tBase < 4 || (!tierEnchant && !tEnchant);
          console.debug("result (2)", result);
          return result;
        }

        return false;
      }
    },
    [tier, multipleTiers, stackFrom],
  );

  /**
   * Whether or not to show a resource (such as bar, cloth, etc) row for a given tier
   */
  const shouldShowResource = useCallback(
    (t) => {
      if (!multipleTiers) {
        // If there are not multiple tiers
        // Show the material for the tier down
        // Examples: 6 -> 5, 5.2 -> 4.2, etc
        if (parseFloat(tier) - parseFloat(t) === 1) {
          return true;
        }

        // Show the resource for the selected tier
        // This is what we will be selling
        return parseFloat(tier) === parseFloat(t);
      } else {
        // If there are multiple tiers

        // If we're refining all tiers, only show the selected tier's resource
        if (parseFloat(stackFrom) === 1) {
          return parseFloat(t) === parseFloat(tier);
        }

        // Show the material for the starting tier
        if (parseFloat(t) === parseFloat(stackFrom)) {
          return true;
        }

        // Show the material for the selected tier
        return parseFloat(t) === parseFloat(tier);
      }
    },
    [tier, multipleTiers, stackFrom],
  );

  const columns = useMemo(() => {
    return [
      {
        field: "image1",
        headerName: "Image",
        width: 60,
        renderCell: (params) => (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              height: "100%",
            }}
          >
            {params.value ? (
              <img src={params.value} alt="" width={40} height={40} />
            ) : (
              ""
            )}
          </Box>
        ),
      },
      {
        field: "material",
        headerName: `Price: ${getMaterialPrettyName(resource)}`,
        width: 120,
        editable: true,
        renderCell: (params) => (
          <Box>
            {params.value ? <span>{params.value}</span> : <span>-</span>}
          </Box>
        ),
      },
      {
        field: "image2",
        headerName: "Image",
        width: 60,
        renderCell: (params) => (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              height: "100%",
            }}
          >
            {params.value ? (
              <img src={params.value} alt="" width={40} height={40} />
            ) : (
              ""
            )}
          </Box>
        ),
      },
      {
        field: "resource",
        headerName: `Price: ${getResourcePrettyName(resource)}`,
        width: 120,
        editable: true,
        renderCell: (params) => (
          <Box>
            {params.value ? <span>{params.value}</span> : <span>-</span>}
          </Box>
        ),
      },
      { field: "cost", headerName: "Cost", width: 90 },
      { field: "profit", headerName: "Profit", width: 90 },
      { field: "gain", headerName: "Gain", width: 90 },
    ];
  }, [resource]);

  const rows = useMemo(() => {
    return tiers
      .filter((tier) => shouldShowResource(tier) || shouldShowMaterial(tier))
      .map((tier) => ({
        id: tier,
        image1:
          shouldShowMaterial(tier) &&
          `https://render.albiononline.com/v1/item/${getMaterialAPIName(resource, tier)}.png`,
        image2:
          shouldShowResource(tier) &&
          `https://render.albiononline.com/v1/item/${getResourceAPIName(resource, tier)}.png`,
        material: shouldShowMaterial(tier) && 50,
        resource: shouldShowResource(tier) && 150,
        profit: 100,
        gain: "50%",
        cost: "230,000",
      }));
  }, [shouldShowMaterial, shouldShowResource, resource]);

  return (
    <>
      <AppBar />
      <Container sx={{ my: 3 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Refining Calculator
        </Typography>
        <Paper elevation={2} sx={{ p: 2 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Settings
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <FormControl variant="outlined" sx={{ minWidth: "150px" }}>
              <InputLabel id="resource-label">Resource</InputLabel>
              <Select
                variant="outlined"
                id="resource-select"
                labelId="resource-label"
                value={resource}
                label="Resource"
                onChange={(event) => setResource(event.target.value)}
              >
                <MenuItem value="BAR">Bar</MenuItem>
                <MenuItem value="CLOTH">Cloth</MenuItem>
                <MenuItem value="LEATHER">Leather</MenuItem>
                <MenuItem value="PLANK">Plank</MenuItem>
                <MenuItem value="STONE">Stone</MenuItem>
              </Select>
            </FormControl>

            <FormControl variant="outlined" sx={{ minWidth: "150px" }}>
              <InputLabel id="refining-tier">Tier</InputLabel>
              <Select
                variant="outlined"
                id="refining-tier"
                labelId="refining-tier"
                value={tier}
                label="Tier"
                onChange={(event) => setTier(event.target.value)}
              >
                {tiers.map((tier) => (
                  <MenuItem value={tier} key={tier}>
                    {tier}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl variant="outlined" sx={{ minWidth: "150px" }}>
              <InputLabel id="refining-location-label">Refining At</InputLabel>
              <Select
                variant="outlined"
                id="refining-location-select"
                labelId="refining-location-label"
                value={refiningAt}
                label="Resource"
                onChange={(event) => setRefiningAt(event.target.value)}
              >
                <MenuItem value="BONUS_CITY">Bonus City</MenuItem>
                <MenuItem value="OTHER_CITY">Other City</MenuItem>
                <MenuItem value="ISLAND">Island</MenuItem>
              </Select>
            </FormControl>

            <TextField
              id="amount"
              label="Amount"
              variant="outlined"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              sx={{ width: 150 }}
            />

            <TextField
              id="station-fee"
              label="Station Fee"
              variant="outlined"
              value={stationFee}
              onChange={(event) => setStationFee(event.target.value)}
              sx={{ width: 150 }}
            />
          </Box>
          <Box sx={{ mt: 2 }}>
            <Tooltip
              title="Sell order tax is decreased if you have premium"
              placement="top"
            >
              <FormControlLabel
                sx={{ userSelect: "none" }}
                control={<Checkbox defaultChecked />}
                label="Premium"
              />
            </Tooltip>
            <Tooltip title="Applies 2.5% buy order setup fee" placement="top">
              <FormControlLabel
                sx={{ userSelect: "none" }}
                control={<Checkbox defaultChecked />}
                label="Buy Order"
              />
            </Tooltip>
            <Tooltip
              title="Applies 2.5% sell order setup fee and 4/8% tax (premium/non-premium)"
              placement="top"
            >
              <FormControlLabel
                sx={{ userSelect: "none" }}
                control={<Checkbox defaultChecked />}
                label="Sell Order"
              />
            </Tooltip>
            <Tooltip title="Refining multiple tiers" placement="top">
              <FormControlLabel
                sx={{ userSelect: "none" }}
                control={
                  <Checkbox
                    checked={Boolean(multipleTiers)}
                    onChange={(e) => setMultipleTiers(e.target.checked)}
                  />
                }
                label="Multiple tiers"
              />
            </Tooltip>
          </Box>

          {multipleTiers && (
            <Box sx={{ mt: 2 }}>
              <FormControl variant="outlined" sx={{ minWidth: "150px" }}>
                <InputLabel id="refining-starting-tier-label">
                  Starting tier
                </InputLabel>
                <Select
                  variant="outlined"
                  id="refining-starting-tier"
                  labelId="refining-starting-tier-label"
                  value={stackFrom}
                  label="Stack From"
                  onChange={(event) => setStackFrom(event.target.value)}
                >
                  <MenuItem value="1">All</MenuItem>
                  {tiers
                    .filter((t) => parseFloat(t) < parseFloat(tier))
                    .filter((t) => {
                      if (!tier.includes(".")) {
                        return !t.includes(".");
                      } else {
                        if (parseFloat(t) <= 4) {
                          return true;
                        }

                        const [_, enchant] = tier.split(".");
                        if (enchant !== t.split(".")[1]) {
                          return false;
                        }
                      }
                      return true;
                    })
                    .map((tier) => (
                      <MenuItem value={tier} key={tier}>
                        {tier}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
          )}
        </Paper>

        <Paper elevation={2} sx={{ p: 2, mt: 3 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Prices
          </Typography>
          <Typography sx={{ mb: 2 }} maxWidth={800}>
            Prices are auto-filled if available from AOData API.{" "}
            <span style={{ fontWeight: "bold" }}>
              You can double click on a cell to manually modify the price.
            </span>{" "}
            It is suggested to double-check values when calculating profit.
          </Typography>
          <DataGrid
            columns={columns}
            rows={rows}
            hideFooter={true}
            disableRowSelectionOnClick={true}
            disableColumnSorting={true}
            disableColumnMenu={true}
          />
        </Paper>
      </Container>
    </>
  );
}

export default App;
